import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { ListarPacientesQueryDto } from './dto/listar-pacientes.dto';
import { Prisma } from '@prisma/client';
import { ClinicalUser, linkedPatientWhere, isRestrictedClinician } from '../auth/clinical-access';

@Injectable()
export class PacientesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePacienteDto) {
    const { responsaveis, diagnosticos, ...dados } = dto;

    return this.prisma.paciente.create({
      data: {
        ...dados,
        dataNascimento: new Date(dados.dataNascimento),
        responsaveis: responsaveis
          ? { create: responsaveis }
          : undefined,
        diagnosticos: diagnosticos
          ? { create: diagnosticos }
          : undefined,
      },
      include: {
        responsaveis: { omit: { senhaPortal: true } },
        diagnosticos: true,
      },
    });
  }

  async findAll(query: ListarPacientesQueryDto, user?: ClinicalUser) {
    const {
      busca,
      status,
      page = 1,
      limit = 20,
      orderBy = 'nome',
    } = query;

    const skip = (page - 1) * limit;

    const where: Prisma.PacienteWhereInput = {
      ...(isRestrictedClinician(user) && { AND: [linkedPatientWhere(user)] }),
      ativo: true,
      ...(status && { status }),
      ...(busca && {
        OR: [
          { nome: { contains: busca, mode: 'insensitive' } },
          { cpf: { contains: busca } },
          { escola: { contains: busca, mode: 'insensitive' } },
          {
            responsaveis: {
              some: {
                OR: [
                  { nome: { contains: busca, mode: 'insensitive' } },
                  { telefone: { contains: busca } },
                ],
              },
            },
          },
        ],
      }),
    };

    const [pacientes, total] = await Promise.all([
      this.prisma.paciente.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [orderBy]: 'asc' },
        include: {
          responsaveis: {
            omit: { senhaPortal: true },
            where: { isPrincipal: true },
            take: 1,
          },
          diagnosticos: true,
          _count: {
            select: { agendamentos: true, prontuarios: true },
          },
        },
      }),
      this.prisma.paciente.count({ where }),
    ]);

    return {
      data: pacientes,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const paciente = await this.prisma.paciente.findUnique({
      where: { id },
      include: {
        responsaveis: { omit: { senhaPortal: true } },
        diagnosticos: true,
        planosTerapeuticos: {
          include: {
            metas: {
              include: { historicoProgresso: { orderBy: { data: 'desc' }, take: 5 } },
            },
          },
        },
        _count: {
          select: {
            agendamentos: true,
            prontuarios: true,
            arquivos: true,
            laudos: true,
          },
        },
      },
    });

    if (!paciente) {
      throw new NotFoundException(`Paciente ${id} não encontrado`);
    }

    return paciente;
  }

  async update(id: string, dto: UpdatePacienteDto) {
    const { responsaveis, diagnosticos, ...dados } = dto;
    // Coleções são mescladas: omissão/array vazio nunca apaga familiares nem seus acessos.
    return this.prisma.$transaction(async tx => {
      const locked = await tx.$queryRaw<Array<{ id: string }>>`SELECT id FROM pacientes WHERE id = ${id} FOR UPDATE`;
      if (!locked.length) throw new NotFoundException(`Paciente ${id} não encontrado`);

      if (responsaveis !== undefined) {
        const current = await tx.responsavel.findMany({ where: { pacienteId: id } });
        const used = new Set<string>();
        if (responsaveis.filter(item => item.isPrincipal === true).length > 1) {
          throw new BadRequestException('Selecione somente um responsável principal.');
        }
        if (responsaveis.some(item => item.isPrincipal === true)) {
          await tx.responsavel.updateMany({ where: { pacienteId: id }, data: { isPrincipal: false } });
        }
        for (const item of responsaveis) {
          const { id: childId, ...values } = item;
          const candidates = childId ? current.filter(row => row.id === childId) : current.filter(row =>
            (values.cpf && row.cpf === values.cpf) ||
            (values.email && row.email?.toLowerCase() === values.email.toLowerCase()) ||
            (!values.cpf && !values.email && row.nome === values.nome && row.grauParent === values.grauParent));
          if ((childId && candidates.length !== 1) || candidates.length > 1) {
            throw new BadRequestException('Responsável não pertence ao paciente ou identificação ambígua. Informe o ID correto.');
          }
          const existing = candidates[0];
          if (existing) {
            if (used.has(existing.id)) throw new BadRequestException('Responsável duplicado na atualização.');
            used.add(existing.id);
            await tx.responsavel.update({ where: { id: existing.id }, data: values });
          } else {
            if (current.length >= 5) throw new BadRequestException('O paciente pode ter no máximo cinco responsáveis.');
            const created = await tx.responsavel.create({ data: { ...values, pacienteId: id } });
            current.push(created);
            used.add(created.id);
          }
        }
      }

      if (diagnosticos !== undefined) {
        const current = await tx.diagnostico.findMany({ where: { pacienteId: id } });
        const used = new Set<string>();
        for (const item of diagnosticos) {
          const { id: childId, ...values } = item;
          const candidates = childId ? current.filter(row => row.id === childId) : current.filter(row =>
            values.cid ? row.cid === values.cid : row.descricao === values.descricao);
          if ((childId && candidates.length !== 1) || candidates.length > 1) {
            throw new BadRequestException('Diagnóstico não pertence ao paciente ou identificação ambígua. Informe o ID correto.');
          }
          const existing = candidates[0];
          if (existing) {
            if (used.has(existing.id)) throw new BadRequestException('Diagnóstico duplicado na atualização.');
            used.add(existing.id);
            await tx.diagnostico.update({ where: { id: existing.id }, data: values });
          } else {
            const created = await tx.diagnostico.create({ data: { ...values, pacienteId: id } });
            current.push(created);
            used.add(created.id);
          }
        }
      }

      return tx.paciente.update({
        where: { id },
        data: {
          ...dados,
          ...(dados.dataNascimento && { dataNascimento: new Date(dados.dataNascimento) }),
        },
        include: { responsaveis: { omit: { senhaPortal: true } }, diagnosticos: true },
      });
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.paciente.update({
      where: { id },
      data: { ativo: false, status: 'INATIVO' },
    });
  }

  async updateFoto(id: string, caminho: string) {
    return this.prisma.paciente.update({
      where: { id },
      data: { foto: caminho },
    });
  }

  async getProntuarios(id: string) {
    return this.prisma.prontuario.findMany({
      where: { pacienteId: id },
      include: { profissional: { include: { usuario: { select: { id: true, nome: true, foto: true } } } } },
      orderBy: { data: 'desc' },
    });
  }

  async getAgendamentos(id: string) {
    return this.prisma.agendamento.findMany({
      where: { pacienteId: id },
      include: {
        profissional: { include: { usuario: { select: { id: true, nome: true, foto: true } } } },
        sala: true,
        frequencia: true,
      },
      orderBy: { data: 'desc' },
    });
  }

  async getEvolucao(id: string) {
    return this.prisma.evolucao.findMany({
      where: { pacienteId: id },
      orderBy: { data: 'asc' },
    });
  }

  async getFinanceiro(id: string) {
    return this.prisma.lancamento.findMany({
      where: { pacienteId: id },
      orderBy: { criadoEm: 'desc' },
    });
  }

  async getTimeline(id: string) {
    const [prontuarios, avaliacoes, arquivos, laudos] = await Promise.all([
      this.prisma.prontuario.findMany({
        where: { pacienteId: id },
        orderBy: { data: 'desc' },
        take: 10,
        select: { id: true, data: true, observacoes: true, profissionalId: true },
      }),
      this.prisma.avaliacao.findMany({
        where: { pacienteId: id },
        orderBy: { data: 'desc' },
        take: 5,
        include: { tipo: true },
      }),
      this.prisma.arquivo.findMany({
        where: { pacienteId: id },
        orderBy: { criadoEm: 'desc' },
        take: 5,
      }),
      this.prisma.laudo.findMany({
        where: { pacienteId: id },
        orderBy: { criadoEm: 'desc' },
        take: 5,
        include: { modelo: true },
      }),
    ]);

    // Combinar e ordenar por data
    const timeline = [
      ...prontuarios.map(p => ({ tipo: 'prontuario', data: p.data, dados: p })),
      ...avaliacoes.map(a => ({ tipo: 'avaliacao', data: a.data, dados: a })),
      ...arquivos.map(a => ({ tipo: 'arquivo', data: a.criadoEm, dados: a })),
      ...laudos.map(l => ({ tipo: 'laudo', data: l.criadoEm, dados: l })),
    ].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());

    return timeline;
  }
}
