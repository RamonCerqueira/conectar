import { Injectable, ExecutionContext, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../../prisma/prisma.service';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector, private prisma: PrismaService) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;
    const allowed = await super.canActivate(context);
    const req = context.switchToHttp().getRequest();
    if (req.user?.perfil !== 'PAIS') {
      const rawPath = (req.path as string).replace(/^\/api/i, '').replace(/\/$/, '');
      const path = rawPath.toLowerCase();
      const resource = path.split('/')[1];
      if (req.user.perfil === 'FINANCEIRO' &&
          (['agenda', 'salas'].includes(resource) || /^\/profissionais\/[^/]+\/agenda$/.test(path))) {
        throw new ForbiddenException('Agenda clínica restrita à equipe de atendimento.');
      }
      const clinicalRoles = ['ADMINISTRADOR', 'DIRETOR', 'COORDENADOR',
        'PSICOLOGO', 'PSICOPEDAGOGO', 'NEUROPSICÓLOGO', 'FONOAUDIOLOGO',
        'TERAPEUTA_OCUPACIONAL', 'PEDAGOGO', 'MEDICO', 'SUPERVISOR'];
      const financeRoles = ['ADMINISTRADOR', 'DIRETOR', 'FINANCEIRO'];
      const managementRoles = ['ADMINISTRADOR', 'DIRETOR', 'COORDENADOR'];

      if (['prontuarios', 'avaliacoes', 'plano-terapeutico', 'exercicios', 'ia', 'laudos', 'escolar', 'materiais'].includes(resource) &&
          !clinicalRoles.includes(req.user.perfil)) {
        throw new ForbiddenException('Acesso restrito à equipe clínica.');
      }
      // R01: Sub-rotas clínicas sob /pacientes/:id/* exigem perfil clínico
      if (/^\/pacientes\/[^/]+\/(prontuarios|evolucao|timeline|dossie-pdf)$/.test(path) &&
          !clinicalRoles.includes(req.user.perfil)) {
        throw new ForbiddenException('Dados clínicos do paciente são restritos à equipe clínica.');
      }
      // Gestão explícita da equipe multiprofissional do paciente restrita à gestão/coordenação
      if (/^\/pacientes\/[^/]+\/equipe(\/[^/]+)?$/.test(path) &&
          ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) &&
          !managementRoles.includes(req.user.perfil)) {
        throw new ForbiddenException('Somente administração ou coordenação podem alterar a equipe do paciente.');
      }
      // R02: Sub-rota financeira sob /pacientes/:id/financeiro exige perfil financeiro
      if (/^\/pacientes\/[^/]+\/financeiro$/.test(path) &&
          !financeRoles.includes(req.user.perfil)) {
        throw new ForbiddenException('Histórico financeiro do paciente é restrito ao setor financeiro.');
      }
      // R03: Relatórios clínicos/pacientes bloqueados para FINANCEIRO
      if (['/relatorios/pacientes', '/relatorios/atendimentos'].includes(path) &&
          req.user.perfil === 'FINANCEIRO') {
        throw new ForbiddenException('Relatórios clínicos restritos à equipe assistencial e gestão.');
      }
      // R09: Exclusões estruturais e gestão de modelos de contrato restritas à gestão
      if (req.method === 'DELETE' &&
          (/^\/pacientes\/[^/]+$/.test(path) || /^\/salas\/[^/]+$/.test(path) || /^\/contratos\/[^/]+$/.test(path)) &&
          !managementRoles.includes(req.user.perfil)) {
        throw new ForbiddenException('Exclusão restrita à gestão administrativa.');
      }
      if (path.startsWith('/contratos/modelos') &&
          ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) &&
          !managementRoles.includes(req.user.perfil)) {
        throw new ForbiddenException('Gestão de modelos de contrato restrita à administração/coordenação.');
      }
      if (resource === 'frequencia' && ![...clinicalRoles, 'RECEPCAO'].includes(req.user.perfil)) {
        throw new ForbiddenException('Acesso de frequência restrito.');
      }
      if (req.user.perfil === 'FINANCEIRO' && resource === 'pacientes' &&
          !(req.method === 'GET' && (path === '/pacientes' || /^\/pacientes\/[^/]+\/financeiro$/.test(path)))) {
        throw new ForbiddenException('O financeiro pode consultar somente dados administrativos de pacientes.');
      }
      if (['/relatorios/financeiro', '/dashboard/financeiro'].includes(path) && !financeRoles.includes(req.user.perfil)) {
        throw new ForbiddenException('Relatório financeiro restrito.');
      }
      if ((path === '/profissionais' || path.startsWith('/profissionais/')) &&
          ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) &&
          !['ADMINISTRADOR', 'DIRETOR'].includes(req.user.perfil)) {
        throw new ForbiddenException('Somente a administração pode alterar profissionais.');
      }
      if (path.startsWith('/financeiro') && !financeRoles.includes(req.user.perfil)) {
        if (req.method === 'GET' && (path === '/financeiro/meus-contracheques' || path === '/financeiro/meus-repasses' || /^\/financeiro\/[^/]+\/holerite$/.test(path))) return true;
        throw new ForbiddenException('Acesso financeiro restrito.');
      }
      if (path.startsWith('/comunicacao') && !['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO'].includes(req.user.perfil)) throw new ForbiddenException();
      if (path.startsWith('/arquivos') && path !== '/arquivos/download' && !['ADMINISTRADOR','DIRETOR','COORDENADOR','RECEPCAO','PSICOLOGO','PSICOPEDAGOGO','NEUROPSICÓLOGO','FONOAUDIOLOGO','TERAPEUTA_OCUPACIONAL','PEDAGOGO','MEDICO','SUPERVISOR'].includes(req.user.perfil)) throw new ForbiddenException();
      if (path === '/usuarios' && req.method === 'GET' && req.user.perfil === 'FINANCEIRO') return true;
      if (path.startsWith('/usuarios') && !['ADMINISTRADOR', 'DIRETOR'].includes(req.user.perfil)) {
        const own = /^\/usuarios\/([^/]+)$/i.exec(rawPath)?.[1] === req.user.id;
        const ownPassword = /^\/usuarios\/([^/]+)\/senha$/i.exec(rawPath)?.[1] === req.user.id;
        if (own && req.method === 'GET') return true;
        if (own && req.method === 'PUT' && Object.keys(req.body || {}).every(key => ['nome', 'foto'].includes(key))) return true;
        if (ownPassword && req.method === 'PUT') return true;
        throw new ForbiddenException('Somente a administração pode gerenciar outras contas.');
      }
      return Boolean(allowed);
    }
    const parent = await this.prisma.responsavel.findUnique({ where: { id: req.user.id }, select: { pacienteId: true, ativoPortal: true } });
    if (!parent?.ativoPortal) throw new ForbiddenException('Acesso ao portal desativado.');
    const path = (req.path as string).replace(/^\/api/, '').replace(/\/$/, '');
    if (path === '/auth/logout' || (req.method === 'GET' && path === '/auth/me')) return true;
    if (req.method === 'GET') {
      if (path === '/profissionais' || path === '/arquivos/download') return true;
      if (/^\/financeiro\/[^/]+\/(pix|recibo)$/.test(path)) return true;
      const patientRoute = path.match(/^\/pacientes\/([^/]+)(?:\/(agendamentos|financeiro|evolucao))?$/);
      const clinicalRoute = path.match(/^\/(prontuarios|exercicios|arquivos|plano-terapeutico)\/paciente\/([^/]+)$/);
      const requested = patientRoute?.[1] || clinicalRoute?.[2];
      if (requested === parent.pacienteId) return true;
    }
    if (req.method === 'POST' && path === '/agenda' && req.body?.pacienteId === parent.pacienteId) {
      const allowedParentScheduleFields = ['pacienteId', 'profissionalId', 'data', 'dataFim', 'tipo', 'observacoes'];
      const bodyKeys = Object.keys(req.body || {});
      if (bodyKeys.every(k => allowedParentScheduleFields.includes(k))) return true;
      throw new ForbiddenException('Campos não permitidos para solicitação de agendamento pelo portal.');
    }
    if (req.method === 'POST' && path === '/agenda/checkin-qrcode' && req.body?.pacienteId === parent.pacienteId) return true;
    const confirmation = path.match(/^\/agenda\/([^/]+)\/status$/);
    if (req.method === 'PATCH' && confirmation && req.body?.status === 'CONFIRMADO' && Object.keys(req.body).length === 1) {
      const item = await this.prisma.agendamento.findUnique({ where: { id: confirmation[1] }, select: { pacienteId: true, status: true } });
      if (item?.pacienteId === parent.pacienteId && ['AGENDADO', 'CONFIRMADO'].includes(item.status)) return true;
    }
    const exercise = path.match(/^\/exercicios\/([^/]+)$/);
    if (req.method === 'PUT' && exercise) {
      const item = await this.prisma.exercicioCasa.findUnique({ where: { id: exercise[1] }, select: { pacienteId: true } });
      if (item?.pacienteId === parent.pacienteId && Object.keys(req.body || {}).every(key => ['realizado', 'observacaoResponsavel'].includes(key)) && typeof req.body.realizado === 'boolean' && (req.body.observacaoResponsavel === undefined || typeof req.body.observacaoResponsavel === 'string')) return true;
    }
    throw new ForbiddenException('Este acesso é restrito aos dados da sua criança.');
  }

  handleRequest(err: any, user: any) {
    if (err || !user) {
      throw err || new UnauthorizedException('Acesso não autorizado');
    }
    return user;
  }
}
