import { CanActivate, ExecutionContext, Injectable, ForbiddenException, BadRequestException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../../prisma/prisma.service';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { assertLinkedPatient, assertClinicalStorageReference, isRestrictedClinician } from '../clinical-access';

@Injectable()
export class ClinicalScopeGuard implements CanActivate {
  constructor(private reflector: Reflector, private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (this.reflector.getAllAndOverride(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()])) return true;
    const req = context.switchToHttp().getRequest();
    const user = req.user;
    if (!isRestrictedClinician(user)) return true; // JWT e escopo dos pais são aplicados antes.
    const path = (req.path as string).replace(/^\/api/i, '').replace(/\/$/, '');
    const lower = path.toLowerCase();
    const write = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
    const body = req.body || {};
    if (write) {
      for (const key of ['caminho', 'caminhoPdf', 'url']) {
        await assertClinicalStorageReference(this.prisma, user, body[key]);
      }
    }
    const patient = async (id?: string) => assertLinkedPatient(this.prisma, user, id);
    const forbid = () => { throw new ForbiddenException('Operação fora do escopo do profissional.'); };
    const fields = (allowed: string[]) => {
      if (typeof body !== 'object' || Array.isArray(body) || Object.keys(body).some(key => !allowed.includes(key))) {
        throw new BadRequestException('Campos não permitidos nesta operação clínica.');
      }
    };
    const professional = async (id?: string) => {
      if (!id) return forbid();
      const row = await this.prisma.profissional.findUnique({ where: { id }, select: { usuarioId: true, ativo: true } });
      if (!row?.ativo || row.usuarioId !== user.id) forbid();
    };

    if (lower.startsWith('/pacientes/')) {
      const match = /^\/pacientes\/([^/]+)(?:\/(.*))?$/i.exec(path)!;
      await patient(match[1]);
      if (write && !(req.method === 'POST' && match[2]?.toLowerCase() === 'foto')) forbid();
      return true;
    }
    if (lower === '/pacientes') { if (write) forbid(); return true; }

    if (lower === '/agenda/lista-espera' || lower.startsWith('/agenda/lista-espera/') || lower === '/agenda/checkin-qrcode') forbid();
    const blocked = /^\/agenda\/bloqueios(?:\/([^/]+))?$/i.exec(path);
    if (blocked) {
      if (req.method === 'POST') { fields(['profissionalId', 'inicio', 'fim', 'motivo']); await professional(body.profissionalId); }
      else if (req.method === 'DELETE') {
        const row = await this.prisma.bloqueioAgenda.findUnique({ where: { id: blocked[1] }, select: { profissionalId: true } });
        await professional(row?.profissionalId);
      } else await professional(blocked[1]);
      return true;
    }
    if (lower === '/agenda/disponibilidade') return true; // Service retorna somente horários, sem dados do paciente.
    if (lower === '/agenda' && req.method === 'POST') {
      await patient(body.pacienteId); await professional(body.profissionalId); return true;
    }
    const appointment = /^\/agenda\/([^/]+)(?:\/status)?$/i.exec(path);
    if (appointment) {
      const row = await this.prisma.agendamento.findUnique({ where: { id: appointment[1] }, select: { pacienteId: true, profissionalId: true } });
      await patient(row?.pacienteId);
      if (write) {
        await professional(row?.profissionalId);
        if (body.pacienteId !== undefined && body.pacienteId !== row?.pacienteId) forbid();
        if (body.profissionalId !== undefined) await professional(body.profissionalId);
        if (req.method === 'PATCH') fields(['status', 'justificativa']);
      }
      return true;
    }
    if (lower.startsWith('/salas') && write) forbid();
    if (lower.startsWith('/contratos') && write) forbid();
    if (lower.startsWith('/materiais') && write) forbid();

    const byPatient = /^\/(prontuarios|avaliacoes|plano-terapeutico|frequencia|exercicios|arquivos|laudos|contratos|escolar)\/paciente\/([^/]+)$/i.exec(path);
    if (byPatient) { await patient(byPatient[2]); return true; }
    if (lower === '/arquivos/upload' || lower === '/arquivos/download') return true; // Checagem depois de parse multipart/resolução do documento.

    const clinicalFields: Record<string, string[]> = {
      prontuarios: ['pacienteId', 'agendamentoId', 'data', 'queixaPrincipal', 'observacoes', 'objetivosSessao', 'atividadesRealizadas', 'resultados', 'comportamento', 'orientacoesPais', 'proximaMeta', 'dadosExtra'],
      avaliacoes: ['pacienteId', 'tipoId', 'tipo', 'data', 'conclusao', 'respostas'],
      'plano-terapeutico': ['pacienteId', 'titulo', 'descricao', 'ativo'],
      exercicios: ['pacienteId', 'titulo', 'descricao', 'tipo', 'caminho', 'url', 'realizado', 'observacaoResponsavel'],
      frequencia: ['pacienteId', 'agendamentoId', 'status', 'justificativa'],
      laudos: ['pacienteId', 'modeloId', 'conteudo', 'caminhoPdf', 'revisado', 'publicado'],
    };
    if (lower === '/avaliacoes/tipos' || lower === '/laudos/modelos') {
      if (write) forbid(); return true;
    }
    const rootResource = /^\/(prontuarios|avaliacoes|plano-terapeutico|exercicios|frequencia|laudos)$/i.exec(path);
    if (rootResource && req.method === 'POST') {
      fields(clinicalFields[rootResource[1].toLowerCase()]); await patient(body.pacienteId);
      if (body.agendamentoId) {
        const row = await this.prisma.agendamento.findUnique({ where: { id: body.agendamentoId }, select: { pacienteId: true } });
        if (row?.pacienteId !== body.pacienteId) forbid();
      }
      return true;
    }
    const laudoPdf = /^\/laudos\/([^/]+)\/pdf$/i.exec(path);
    if (laudoPdf) {
      const row = await this.prisma.laudo.findUnique({ where: { id: laudoPdf[1] }, select: { pacienteId: true } });
      await patient(row?.pacienteId);
      return true;
    }
    const record = /^\/(prontuarios|exercicios|frequencia|laudos|arquivos)\/([^/]+)$/i.exec(path);
    if (record) {
      const [_, resource, id] = record;
      const key = resource.toLowerCase();
      const delegates = { prontuarios: this.prisma.prontuario, exercicios: this.prisma.exercicioCasa,
        frequencia: this.prisma.frequencia, laudos: this.prisma.laudo, arquivos: this.prisma.arquivo };
      const row = await (delegates[key] as any).findUnique({ where: { id }, select: { pacienteId: true } });
      await patient(row?.pacienteId);
      if (write && key !== 'arquivos') {
        fields(clinicalFields[key].filter(field => !['pacienteId', 'agendamentoId'].includes(field)));
        if (key === 'prontuarios') {
          const authored = await this.prisma.prontuario.findUnique({ where: { id }, select: { profissional: { select: { usuarioId: true } } } });
          if (authored?.profissional.usuarioId !== user.id) forbid();
        }
      }
      return true;
    }
    const addGoal = /^\/plano-terapeutico\/([^/]+)\/metas$/i.exec(path);
    if (addGoal) {
      const row = await this.prisma.planoTerapeutico.findUnique({ where: { id: addGoal[1] }, select: { pacienteId: true } });
      await patient(row?.pacienteId); fields(['objetivo', 'descricao', 'prazo']); return true;
    }
    const goal = /^\/plano-terapeutico\/metas\/([^/]+)\/progresso$/i.exec(path);
    if (goal) {
      const row = await this.prisma.metaTerapeutica.findUnique({ where: { id: goal[1] }, select: { plano: { select: { pacienteId: true } } } });
      await patient(row?.plano.pacienteId); return true;
    }
    const aiRecord = /^\/ia\/resumir-sessao\/([^/]+)$/i.exec(path);
    if (aiRecord) {
      const row = await this.prisma.prontuario.findUnique({ where: { id: aiRecord[1] }, select: { pacienteId: true } });
      await patient(row?.pacienteId); return true;
    }
    const aiPatient = /^\/ia\/(plano-terapeutico|gerar-laudo|analisar-evolucao|chat)\/([^/]+)$/i.exec(path);
    if (aiPatient) { await patient(aiPatient[2]); return true; }
    if (lower === '/escolar/contatos' && req.method === 'POST') {
      fields(['pacienteId', 'escola', 'professor', 'coordenador', 'telefone', 'email', 'observacoes']); await patient(body.pacienteId); return true;
    }
    const school = /^\/escolar\/(contatos|reunioes|relatorios)(?:\/([^/]+)(?:\/enviar)?)?$/i.exec(path);
    if (school && write) {
      const kind = school[1].toLowerCase();
      if (kind === 'contatos') {
        const row = await this.prisma.contatoEscolar.findUnique({ where: { id: school[2] }, select: { pacienteId: true } });
        await patient(row?.pacienteId);
      } else if (req.method === 'POST') {
        fields(kind === 'reunioes' ? ['contatoId', 'data', 'objetivo', 'resumo', 'participantes'] : ['contatoId', 'titulo', 'caminho']);
        const row = await this.prisma.contatoEscolar.findUnique({ where: { id: body.contatoId }, select: { pacienteId: true } });
        await patient(row?.pacienteId);
      } else {
        const row = kind === 'reunioes'
          ? await this.prisma.reuniaoEscolar.findUnique({ where: { id: school[2] }, select: { contato: { select: { pacienteId: true } } } })
          : await this.prisma.relatorioEscolar.findUnique({ where: { id: school[2] }, select: { contato: { select: { pacienteId: true } } } });
        await patient(row?.contato.pacienteId);
      }
      return true;
    }
    // Listagens têm filtro no banco; demais rotas sem paciente só tratam conta própria/catálogo.
    return true;
  }
}
