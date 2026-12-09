import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AgendaGateway } from '../websocket/agenda.gateway';
import { CreateAgendamentoDto } from './dto/create-agendamento.dto';
import { UpdateAgendamentoDto } from './dto/update-agendamento.dto';
import { AgendaQueryDto } from './dto/agenda-query.dto';
import { StatusAgendamento } from '@prisma/client';
import { addWeeks, startOfDay, endOfDay } from 'date-fns';
import { ClinicalUser, patientRelationScope } from '../auth/clinical-access';

@Injectable()
export class AgendaService {
  constructor(
    private prisma: PrismaService,
    private gateway: AgendaGateway,
  ) {}

  async create(dto: CreateAgendamentoDto) {
    const { repetirSemanal, semanas, ...dados } = dto;

    // Se já tiver uma marcação futura, não deixar marcar outra data anterior a ela
    const agendamentoFuturo = await this.prisma.agendamento.findFirst({
      where: {
        pacienteId: dados.pacienteId,
        data: { gt: new Date() },
        status: { in: ['AGENDADO', 'CONFIRMADO'] },
      },
      orderBy: { data: 'asc' },
    });

    if (agendamentoFuturo) {
      const novaData = new Date(dados.data);
      if (novaData < agendamentoFuturo.data) {
        throw new BadRequestException(
          `Não é permitido agendar uma consulta em data anterior a uma marcação futura ativa (${agendamentoFuturo.data.toLocaleDateString('pt-BR')}). Solicite a desmarcação da consulta futura ao corpo administrativo.`
        );
      }
    }

    // Verificar conflito de sala
    if (dados.salaId) {
      await this.verificarConflito(dados.salaId, dados.data, dados.dataFim);
    }

    // Verificar conflito de profissional
    await this.verificarConflitoProfissional(dados.profissionalId, dados.data, dados.dataFim);

    // Criar agendamento único ou recorrente
    if (repetirSemanal && semanas && semanas > 1) {
      return this.criarRecorrente(dados, semanas);
    }

    const agendamento = await this.prisma.agendamento.create({
      data: {
        ...dados,
        data: new Date(dados.data),
        dataFim: new Date(dados.dataFim),
      },
      include: this.includeRelacoes(),
    });

    // Emitir via WebSocket
    this.gateway.emitNovoAgendamento(agendamento);
    return agendamento;
  }

  async findAll(query: AgendaQueryDto, user?: ClinicalUser) {
    const { inicio, fim, profissionalId, pacienteId, salaId, status } = query;

    return this.prisma.agendamento.findMany({
      where: {
        ...patientRelationScope(user),
        ...(inicio && fim && {
          data: {
            gte: new Date(inicio),
            lte: new Date(fim),
          },
        }),
        ...(profissionalId && { profissionalId }),
        ...(pacienteId && { pacienteId }),
        ...(salaId && { salaId }),
        ...(status && { status: status as StatusAgendamento }),
      },
      include: this.includeRelacoes(),
      orderBy: { data: 'asc' },
    });
  }

  async findOne(id: string) {
    const ag = await this.prisma.agendamento.findUnique({
      where: { id },
      include: this.includeRelacoes(),
    });
    if (!ag) throw new NotFoundException('Agendamento não encontrado');
    return ag;
  }

  async update(id: string, dto: UpdateAgendamentoDto) {
    const existing = await this.findOne(id);

    const effectiveData = dto.data ?? existing.data.toISOString();
    const effectiveDataFim = dto.dataFim ?? existing.dataFim.toISOString();
    const effectiveSalaId = dto.salaId !== undefined ? dto.salaId : existing.salaId;
    const effectiveProfissionalId = dto.profissionalId ?? existing.profissionalId;

    // A11: Sempre verifica conflitos de sala e profissional usando os valores efetivos
    if (dto.data || dto.dataFim || dto.salaId !== undefined || dto.profissionalId) {
      if (effectiveSalaId) {
        await this.verificarConflito(effectiveSalaId, effectiveData, effectiveDataFim, id);
      }
      if (effectiveProfissionalId) {
        await this.verificarConflitoProfissional(effectiveProfissionalId, effectiveData, effectiveDataFim, id);
      }
    }

    const agendamento = await this.prisma.agendamento.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.data && { data: new Date(dto.data) }),
        ...(dto.dataFim && { dataFim: new Date(dto.dataFim) }),
      },
      include: this.includeRelacoes(),
    });

    this.gateway.emitAgendamentoAtualizado(agendamento);
    return agendamento;
  }

  async updateStatus(
    id: string,
    status: string,
    justificativa?: string,
    checkout?: {
      pagoNaRecepcao?: boolean;
      valorPago?: number;
      formaPagamento?: string;
      contaCaixa?: string;
      userPerfil?: string;
    },
  ) {
    await this.findOne(id);

    const canReceiveAtDesk = !checkout?.userPerfil ||
      ['ADMINISTRADOR', 'DIRETOR', 'COORDENADOR', 'RECEPCAO', 'FINANCEIRO'].includes(checkout.userPerfil);

    // A12 + R06: Atualiza status, frequência, lançamento financeiro e sala em uma única transação atômica
    const { agendamento, salaStatus } = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.agendamento.update({
        where: { id },
        data: { status: status as StatusAgendamento },
        include: this.includeRelacoes(),
      });

      if (['PRESENTE', 'FALTOU', 'FALTA_JUSTIFICADA', 'CANCELADO', 'REPOSICAO'].includes(status)) {
        await tx.frequencia.upsert({
          where: { agendamentoId: id },
          update: { status: status as StatusAgendamento, justificativa },
          create: {
            agendamentoId: id,
            pacienteId: updated.pacienteId,
            status: status as StatusAgendamento,
            justificativa,
          },
        });
      }

      if (status === 'PRESENTE') {
        const exists = await tx.lancamento.findFirst({
          where: {
            pacienteId: updated.pacienteId,
            observacoes: { contains: `Agendamento Ref: ${id}` },
          },
        });

        if (!exists) {
          if (checkout?.pagoNaRecepcao && canReceiveAtDesk && Number(checkout.valorPago) > 0) {
            await tx.lancamento.create({
              data: {
                tipo: 'RECEITA',
                descricao: `[Consulta] Atendimento - ${updated.paciente.nome}`,
                valor: Number(checkout.valorPago),
                formaPagamento: (checkout.formaPagamento as any) || 'DINHEIRO',
                status: 'PAGO',
                vencimento: new Date(),
                pagamento: new Date(),
                pacienteId: updated.pacienteId,
                observacoes: `Consulta particular paga na recepção. Agendamento Ref: ${id}`,
                contaCaixa: checkout.contaCaixa || 'Caixa Recepção',
              },
            });
          } else {
            const paciente = await tx.paciente.findUnique({
              where: { id: updated.pacienteId },
            });
            if (paciente && paciente.modeloCobranca === 'POR_CONSULTA') {
              const valor = paciente.valorConsulta ? Number(paciente.valorConsulta) : 150;
              const dateStr = new Date(updated.data).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
              await tx.lancamento.create({
                data: {
                  tipo: 'RECEITA',
                  descricao: `[Consulta] Atendimento - ${paciente.nome}`,
                  valor,
                  status: 'PENDENTE',
                  vencimento: new Date(),
                  pacienteId: updated.pacienteId,
                  observacoes: `Consulta particular realizada em ${dateStr}. Agendamento Ref: ${id}`,
                  contaCaixa: 'Caixa Geral',
                },
              });
            }
          }
        }
      }

      let nextSalaStatus: 'OCUPADA' | 'DISPONIVEL' | null = null;
      if (status === 'EM_ATENDIMENTO' && updated.salaId) {
        nextSalaStatus = 'OCUPADA';
        await tx.sala.update({ where: { id: updated.salaId }, data: { status: 'OCUPADA' } });
      } else if (['PRESENTE', 'CANCELADO', 'FALTOU'].includes(status) && updated.salaId) {
        nextSalaStatus = 'DISPONIVEL';
        await tx.sala.update({ where: { id: updated.salaId }, data: { status: 'DISPONIVEL' } });
      }

      return { agendamento: updated, salaStatus: nextSalaStatus };
    });

    if (salaStatus && agendamento.salaId) {
      this.gateway.emitSalaAtualizada({ id: agendamento.salaId, status: salaStatus });
    }
    this.gateway.emitAgendamentoAtualizado(agendamento);
    return agendamento;
  }

  async cancelar(id: string) {
    return this.updateStatus(id, 'CANCELADO');
  }

  async verificarDisponibilidade(query: { profissionalId: string; data: string; dataFim: string }) {
    const conflitos = await this.prisma.agendamento.findMany({
      where: {
        profissionalId: query.profissionalId,
        status: { notIn: ['CANCELADO', 'FALTOU'] },
        data: { lt: new Date(query.dataFim) },
        dataFim: { gt: new Date(query.data) },
      },
      select: { data: true, dataFim: true },
    });
    return { disponivel: conflitos.length === 0, conflitos };
  }

  // ─── Lista de Espera ──────────────────────────────────────────
  async getListaEspera() {
    return this.prisma.listaEspera.findMany({
      where: { notificado: false },
      orderBy: { criadoEm: 'asc' },
    });
  }

  async concluirListaEspera(id: string) {
    return this.prisma.listaEspera.update({ where: { id }, data: { notificado: true } });
  }

  async addListaEspera(data: any) {
    return this.prisma.listaEspera.create({ data });
  }

  // ─── Bloqueios ─────────────────────────────────────────────────
  async getBloqueios(profissionalId: string) {
    return this.prisma.bloqueioAgenda.findMany({
      where: { profissionalId },
      orderBy: { inicio: 'asc' },
    });
  }

  async createBloqueio(data: any) {
    return this.prisma.bloqueioAgenda.create({
      data: {
        ...data,
        inicio: new Date(data.inicio),
        fim: new Date(data.fim),
      },
    });
  }

  async removeBloqueio(id: string) {
    await this.prisma.bloqueioAgenda.delete({ where: { id } });
  }

  // ─── Privados ─────────────────────────────────────────────────
  private async verificarConflito(salaId: string, data: string, dataFim: string, excludeId?: string) {
    const conflito = await this.prisma.agendamento.findFirst({
      where: {
        salaId,
        status: { notIn: ['CANCELADO', 'FALTOU'] },
        data: { lt: new Date(dataFim) },
        dataFim: { gt: new Date(data) },
        ...(excludeId && { id: { not: excludeId } }),
      },
    });
    if (conflito) throw new BadRequestException('Sala já ocupada neste horário');
  }

  private async verificarConflitoProfissional(
    profissionalId: string, data: string, dataFim: string, excludeId?: string,
  ) {
    const conflito = await this.prisma.agendamento.findFirst({
      where: {
        profissionalId,
        status: { notIn: ['CANCELADO', 'FALTOU'] },
        data: { lt: new Date(dataFim) },
        dataFim: { gt: new Date(data) },
        ...(excludeId && { id: { not: excludeId } }),
      },
    });
    if (conflito) throw new BadRequestException('Profissional já possui atendimento neste horário');
  }

  private async criarRecorrente(dados: any, semanas: number) {
    const grupoRepeticao = crypto.randomUUID();
    const dataBase = new Date(dados.data);
    const dataFimBase = new Date(dados.dataFim);

    // A10: Valida todas as ocorrências (semanas 0..N-1) e grava tudo de forma atômica
    const agendamentos = await this.prisma.$transaction(async (tx) => {
      const slots: Array<{ data: Date; dataFim: Date }> = [];
      for (let i = 0; i < semanas; i++) {
        const occData = addWeeks(dataBase, i);
        const occFim = addWeeks(dataFimBase, i);
        if (dados.salaId) {
          const conflitoSala = await tx.agendamento.findFirst({
            where: {
              salaId: dados.salaId,
              status: { notIn: ['CANCELADO', 'FALTOU'] },
              data: { lt: occFim },
              dataFim: { gt: occData },
            },
          });
          if (conflitoSala) {
            throw new BadRequestException(
              `Sala já ocupada na semana ${i + 1} (${occData.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}).`,
            );
          }
        }
        const conflitoProf = await tx.agendamento.findFirst({
          where: {
            profissionalId: dados.profissionalId,
            status: { notIn: ['CANCELADO', 'FALTOU'] },
            data: { lt: occFim },
            dataFim: { gt: occData },
          },
        });
        if (conflitoProf) {
          throw new BadRequestException(
            `Profissional já possui atendimento na semana ${i + 1} (${occData.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}).`,
          );
        }
        slots.push({ data: occData, dataFim: occFim });
      }

      const created: any[] = [];
      for (const slot of slots) {
        created.push(
          await tx.agendamento.create({
            data: {
              ...dados,
              data: slot.data,
              dataFim: slot.dataFim,
              repetirSemanal: true,
              grupoRepeticao,
            },
          }),
        );
      }
      return created;
    });

    this.gateway.emitNovoAgendamento({ grupo: grupoRepeticao, quantidade: semanas });
    return agendamentos;
  }

  async checkinQrCode(pacienteId: string, token: string) {
    const expectedToken = process.env.TOTEM_CHECKIN_TOKEN?.trim();
    if (process.env.NODE_ENV === 'production' && !expectedToken) {
      throw new BadRequestException('Token de check-in do totem não configurado no servidor.');
    }
    const validToken = expectedToken || 'totem-checkin-hoje';
    if (!token || token !== validToken) {
      throw new BadRequestException('Token de check-in inválido ou expirado.');
    }

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const agendamento = await this.prisma.agendamento.findFirst({
      where: {
        pacienteId,
        data: {
          gte: todayStart,
          lte: todayEnd,
        },
        status: { in: ['AGENDADO', 'CONFIRMADO'] },
      },
      orderBy: { data: 'asc' },
    });

    if (!agendamento) {
      throw new BadRequestException('Nenhum agendamento ativo encontrado para hoje. Fale com a recepção.');
    }

    return this.updateStatus(agendamento.id, 'PRESENTE');
  }

  private includeRelacoes() {
    return {
      paciente: { select: { id: true, nome: true, foto: true } },
      profissional: {
        include: {
          usuario: { select: { id: true, nome: true, foto: true } },
        },
      },
      sala: { select: { id: true, nome: true, cor: true } },
      frequencia: true,
    };
  }
}
