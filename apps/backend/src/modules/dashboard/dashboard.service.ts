import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { startOfDay, endOfDay, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { ClinicalUser, linkedPatientWhere, patientRelationScope, isRestrictedClinician } from '../auth/clinical-access';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getDashboard(user?: ClinicalUser) {
    const financeVisible = !user || ['ADMINISTRADOR', 'DIRETOR', 'FINANCEIRO'].includes(user.perfil);
    const clinicalVisible = !user || user.perfil !== 'FINANCEIRO';
    const hoje = new Date();
    const inicioHoje = startOfDay(hoje);
    const fimHoje = endOfDay(hoje);
    const inicioMes = startOfMonth(hoje);
    const fimMes = endOfMonth(hoje);

    const [
      atendimentosHoje,
      faltasHoje,
      cancelamentosHoje,
      novoPacientesMes,
      totalPacientesAtivos,
      aguardandoAvaliacao,
      pagamentosPendentes,
      evolucaoFinanceira,
      ocupacaoProfissionais,
    ] = await Promise.all([
      clinicalVisible ? this.prisma.agendamento.count({
        where: {
          data: { gte: inicioHoje, lte: fimHoje },
          ...patientRelationScope(user),
          status: { in: ['CONFIRMADO', 'PRESENTE', 'EM_ATENDIMENTO', 'AGENDADO'] },
        },
      }) : Promise.resolve(0),

      clinicalVisible ? this.prisma.agendamento.count({
        where: {
          data: { gte: inicioHoje, lte: fimHoje },
          status: 'FALTOU',
          ...patientRelationScope(user),
        },
      }) : Promise.resolve(0),

      clinicalVisible ? this.prisma.agendamento.count({
        where: {
          data: { gte: inicioHoje, lte: fimHoje },
          status: 'CANCELADO',
          ...patientRelationScope(user),
        },
      }) : Promise.resolve(0),

      this.prisma.paciente.count({
        where: {
          criadoEm: { gte: inicioMes, lte: fimMes },
          ...linkedPatientWhere(user),
        },
      }),

      this.prisma.paciente.count({
        where: { status: 'ATIVO', ...linkedPatientWhere(user) },
      }),

      clinicalVisible ? this.prisma.paciente.count({
        where: { status: 'LISTA_ESPERA', ...linkedPatientWhere(user) },
      }) : Promise.resolve(0),

      financeVisible ? this.prisma.lancamento.aggregate({
        where: {
          tipo: 'RECEITA',
          status: { in: ['PENDENTE', 'ATRASADO'] },
        },
        _sum: { valor: true },
        _count: true,
      }) : Promise.resolve(null),

      financeVisible ? this.getEvolucaoFinanceira() : Promise.resolve([]),

      clinicalVisible ? this.getOcupacaoProfissionais(inicioHoje, fimHoje, user) : Promise.resolve([]),
    ]);

    return {
      atendimentosHoje,
      faltasHoje,
      cancelamentosHoje,
      novoPacientesMes,
      totalPacientesAtivos,
      aguardandoAvaliacao,
      financeiroVisivel: financeVisible,
      pagamentosPendentes: pagamentosPendentes ? {
        total: pagamentosPendentes._sum.valor ? pagamentosPendentes._sum.valor.toNumber() : 0,
        quantidade: pagamentosPendentes._count,
      } : null,
      evolucaoFinanceira,
      ocupacaoProfissionais,
    };
  }

  async getAgendamentosHoje(user?: ClinicalUser) {
    if (user?.perfil === 'FINANCEIRO') return [];
    const hoje = new Date();
    return this.prisma.agendamento.findMany({
      where: {
        data: { gte: startOfDay(hoje), lte: endOfDay(hoje) },
        ...patientRelationScope(user),
      },
      include: {
        paciente: { select: { id: true, nome: true, foto: true } },
        profissional: {
          include: { usuario: { select: { nome: true, foto: true } } },
        },
        sala: { select: { id: true, nome: true } },
        frequencia: true,
      },
      orderBy: { data: 'asc' },
    });
  }

  async getAlertas(user?: ClinicalUser) {
    const hoje = new Date();
    const alertas: any[] = [];

    // Pagamentos atrasados
    const atrasados = !user || ['ADMINISTRADOR', 'DIRETOR', 'FINANCEIRO'].includes(user.perfil) ? await this.prisma.lancamento.count({
      where: { tipo: 'RECEITA', status: 'ATRASADO' },
    }) : 0;
    if (atrasados > 0) {
      alertas.push({
        tipo: 'warning',
        mensagem: `${atrasados} pagamento(s) atrasado(s)`,
        url: '/financeiro?status=ATRASADO',
      });
    }

    // Pacientes com 3+ faltas nos últimos 30 dias (somente para equipe assistencial/recepção)
    if (!user || user.perfil !== 'FINANCEIRO') {
      const trintaDiasAtras = new Date(hoje.getTime() - 30 * 24 * 60 * 60 * 1000);
      const faltasPorPaciente = await this.prisma.agendamento.groupBy({
        by: ['pacienteId'],
        where: {
          status: 'FALTOU',
          data: { gte: trintaDiasAtras, lte: hoje },
          ...patientRelationScope(user),
        },
        _count: { _all: true },
      });
      const emRiscoEvasao = faltasPorPaciente.filter((row) => row._count._all >= 3).length;
      if (emRiscoEvasao > 0) {
        alertas.push({
          tipo: 'warning',
          mensagem: `${emRiscoEvasao} paciente(s) com 3 ou mais faltas nos últimos 30 dias`,
          url: '/frequencia',
        });
      }
    }

    return alertas;
  }

  async getAniversariantes(user?: ClinicalUser) {
    if (user?.perfil === 'FINANCEIRO') return [];
    const hoje = new Date();
    const mes = hoje.getMonth() + 1;
    const dia = hoje.getDate();
    if (isRestrictedClinician(user)) {
      const items = await this.prisma.paciente.findMany({ where: { ativo: true, ...linkedPatientWhere(user) },
        select: { id: true, nome: true, foto: true, dataNascimento: true } });
      return items.filter(item => item.dataNascimento.getMonth() + 1 === mes && item.dataNascimento.getDate() === dia).slice(0, 10);
    }

    // Aniversariantes do dia (comparação de mês e dia sem ano)
    return this.prisma.$queryRaw`
      SELECT id, nome, foto, "dataNascimento"
      FROM pacientes
      WHERE EXTRACT(MONTH FROM "dataNascimento") = ${mes}
        AND EXTRACT(DAY FROM "dataNascimento") = ${dia}
        AND ativo = true
      LIMIT 10
    `;
  }

  async getResumoFinanceiro() {
    const hoje = new Date();
    const inicioMes = startOfMonth(hoje);
    const fimMes = endOfMonth(hoje);

    const [receitas, despesas] = await Promise.all([
      this.prisma.lancamento.aggregate({
        where: {
          tipo: 'RECEITA',
          status: 'PAGO',
          pagamento: { gte: inicioMes, lte: fimMes },
        },
        _sum: { valor: true },
      }),
      this.prisma.lancamento.aggregate({
        where: {
          tipo: 'DESPESA',
          status: 'PAGO',
          pagamento: { gte: inicioMes, lte: fimMes },
        },
        _sum: { valor: true },
      }),
    ]);

    const receitaTotal = receitas._sum.valor ? receitas._sum.valor.toNumber() : 0;
    const despesaTotal = despesas._sum.valor ? despesas._sum.valor.toNumber() : 0;

    return {
      receita: receitaTotal,
      despesa: despesaTotal,
      lucro: receitaTotal - despesaTotal,
      margem: receitaTotal > 0 ? ((receitaTotal - despesaTotal) / receitaTotal) * 100 : 0,
    };
  }

  private async getEvolucaoFinanceira() {
    const meses: Array<{ mes: string; receita: number; despesa: number }> = [];
    for (let i = 5; i >= 0; i--) {
      const data = subMonths(new Date(), i);
      const inicio = startOfMonth(data);
      const fim = endOfMonth(data);

      const [receitas, despesas] = await Promise.all([
        this.prisma.lancamento.aggregate({
          where: { tipo: 'RECEITA', status: 'PAGO', pagamento: { gte: inicio, lte: fim } },
          _sum: { valor: true },
        }),
        this.prisma.lancamento.aggregate({
          where: { tipo: 'DESPESA', status: 'PAGO', pagamento: { gte: inicio, lte: fim } },
          _sum: { valor: true },
        }),
      ]);

      meses.push({
        mes: data.toLocaleString('pt-BR', { month: 'short' }),
        receita: receitas._sum.valor ? receitas._sum.valor.toNumber() : 0,
        despesa: despesas._sum.valor ? despesas._sum.valor.toNumber() : 0,
      });
    }
    return meses;
  }

  private async getOcupacaoProfissionais(inicio: Date, fim: Date, user?: ClinicalUser) {
    const profissionais = await this.prisma.profissional.findMany({
      where: { ativo: true, ...(isRestrictedClinician(user) && { usuarioId: user!.id }) },
      include: {
        usuario: { select: { nome: true } },
        agendamentos: {
          where: { data: { gte: inicio, lte: fim }, ...patientRelationScope(user) },
          select: { id: true, status: true },
        },
      },
    });

    return profissionais.map((prof) => ({
      id: prof.id,
      nome: prof.usuario.nome,
      especialidade: prof.tipo,
      totalHoje: prof.agendamentos.length,
      presentes: prof.agendamentos.filter((a) => a.status === 'PRESENTE').length,
    }));
  }
}
