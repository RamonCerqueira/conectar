/**
 * Verificação automatizada de matriz Rota × Perfil (todos os 14 perfis)
 * Executa diretamente contra JwtAuthGuard e ClinicalScopeGuard compilados (dist/),
 * sem alterar dados de produção.
 */
const assert = require('node:assert/strict');
const { Reflector } = require('../apps/backend/node_modules/@nestjs/core');
const { JwtAuthGuard } = require('../apps/backend/dist/modules/auth/guards/jwt-auth.guard');
const { ClinicalScopeGuard } = require('../apps/backend/dist/modules/auth/guards/clinical-scope.guard');

const ALL_CLINICIANS = [
  'PSICOLOGO',
  'PSICOPEDAGOGO',
  'NEUROPSICÓLOGO',
  'FONOAUDIOLOGO',
  'TERAPEUTA_OCUPACIONAL',
  'PEDAGOGO',
  'SUPERVISOR',
  'MEDICO',
];

const LINKED_PATIENT = 'pac-vinculado';
const OTHER_PATIENT = 'pac-alheio';
const PARENT_PATIENT = 'pac-filho';

const mockPrisma = {
  responsavel: {
    findUnique: async ({ where }) =>
      where.id === 'resp-1' ? { pacienteId: PARENT_PATIENT, ativoPortal: true } : null,
  },
  paciente: {
    findFirst: async ({ where }) => (where.id === LINKED_PATIENT ? { id: LINKED_PATIENT } : null),
  },
  agendamento: {
    findUnique: async ({ where }) => {
      if (where.id === 'ag-vinculado') return { pacienteId: LINKED_PATIENT, profissionalId: 'prof-1', status: 'AGENDADO' };
      if (where.id === 'ag-filho') return { pacienteId: PARENT_PATIENT, profissionalId: 'prof-1', status: 'AGENDADO' };
      return { pacienteId: OTHER_PATIENT, profissionalId: 'prof-2', status: 'AGENDADO' };
    },
  },
  profissional: {
    findUnique: async ({ where }) =>
      where.id === 'prof-1' ? { usuarioId: 'user-clinico', ativo: true } : { usuarioId: 'outro-user', ativo: true },
  },
  prontuario: {
    findUnique: async ({ where }) =>
      where.id === 'pront-proprio'
        ? { pacienteId: LINKED_PATIENT, profissional: { usuarioId: 'user-clinico' } }
        : { pacienteId: LINKED_PATIENT, profissional: { usuarioId: 'outro-user' } },
  },
  exercicioCasa: {
    findUnique: async ({ where }) =>
      where.id === 'ex-filho' ? { pacienteId: PARENT_PATIENT } : { pacienteId: OTHER_PATIENT },
  },
  arquivo: { findMany: async () => [] },
  contrato: { findMany: async () => [] },
  laudo: {
    findMany: async () => [],
    findUnique: async ({ where }) => (where.id === 'laudo-vinc' ? { pacienteId: LINKED_PATIENT } : { pacienteId: OTHER_PATIENT }),
  },
  lancamento: { findMany: async () => [] },
};

const reflector = new Reflector();
const jwtGuard = new JwtAuthGuard(reflector, mockPrisma);
const clinicalGuard = new ClinicalScopeGuard(reflector, mockPrisma);

// Bypass Passport JWT signature check in unit test; test role/scope logic directly
Object.getPrototypeOf(Object.getPrototypeOf(jwtGuard)).canActivate = async () => true;

function makeContext(user, method, path, body = {}) {
  const req = { user, method, path, body };
  return {
    getHandler: () => () => {},
    getClass: () => class Dummy {},
    switchToHttp: () => ({ getRequest: () => req }),
  };
}

async function runGuards(user, method, path, body = {}) {
  const ctx = makeContext(user, method, path, body);
  try {
    const ok1 = await jwtGuard.canActivate(ctx);
    if (!ok1) return 403;
    const ok2 = await clinicalGuard.canActivate(ctx);
    return ok2 ? 200 : 403;
  } catch (err) {
    return err.status || err.getStatus?.() || 403;
  }
}

async function main() {
  const results = [];
  const check = async (name, user, method, path, expected, body = {}) => {
    const actual = await runGuards(user, method, path, body);
    const passed = actual === expected;
    results.push({ name, actual, expected, passed });
    if (!passed) {
      throw new Error(`FAIL [${name}]: expected ${expected}, got ${actual}`);
    }
  };

  const admin = { id: 'u-admin', perfil: 'ADMINISTRADOR' };
  const diretor = { id: 'u-dir', perfil: 'DIRETOR' };
  const coord = { id: 'u-coord', perfil: 'COORDENADOR' };
  const recep = { id: 'u-rec', perfil: 'RECEPCAO' };
  const fin = { id: 'u-fin', perfil: 'FINANCEIRO' };
  const parent = { id: 'resp-1', perfil: 'PAIS' };

  // R01: Sub-rotas clínicas sob /pacientes/:id/* bloqueadas para RECEPCAO e FINANCEIRO
  for (const sub of ['prontuarios', 'evolucao', 'timeline']) {
    await check(`R01 RECEPCAO bloqueado em /pacientes/:id/${sub}`, recep, 'GET', `/api/pacientes/${LINKED_PATIENT}/${sub}`, 403);
    await check(`R01 FINANCEIRO bloqueado em /pacientes/:id/${sub}`, fin, 'GET', `/api/pacientes/${LINKED_PATIENT}/${sub}`, 403);
    await check(`R01 ADMIN permitido em /pacientes/:id/${sub}`, admin, 'GET', `/api/pacientes/${LINKED_PATIENT}/${sub}`, 200);
  }

  // R02: /pacientes/:id/financeiro restrito ao setor financeiro (e PAIS para próprio filho)
  await check('R02 RECEPCAO bloqueado em /pacientes/:id/financeiro', recep, 'GET', `/api/pacientes/${LINKED_PATIENT}/financeiro`, 403);
  await check('R02 COORDENADOR bloqueado em /pacientes/:id/financeiro', coord, 'GET', `/api/pacientes/${LINKED_PATIENT}/financeiro`, 403);
  await check('R02 FINANCEIRO permitido em /pacientes/:id/financeiro', fin, 'GET', `/api/pacientes/${LINKED_PATIENT}/financeiro`, 200);
  await check('R02 PAIS permitido no próprio filho /pacientes/:id/financeiro', parent, 'GET', `/api/pacientes/${PARENT_PATIENT}/financeiro`, 200);
  await check('R02 PAIS bloqueado em filho alheio /pacientes/:id/financeiro', parent, 'GET', `/api/pacientes/${OTHER_PATIENT}/financeiro`, 403);

  // R03: /relatorios/pacientes e /atendimentos bloqueados para FINANCEIRO; /financeiro permitido
  await check('R03 FINANCEIRO bloqueado em /relatorios/pacientes', fin, 'GET', '/api/relatorios/pacientes', 403);
  await check('R03 FINANCEIRO bloqueado em /relatorios/atendimentos', fin, 'GET', '/api/relatorios/atendimentos', 403);
  await check('R03 FINANCEIRO permitido em /relatorios/financeiro', fin, 'GET', '/api/relatorios/financeiro', 200);
  await check('R03 COORDENADOR bloqueado em /relatorios/financeiro', coord, 'GET', '/api/relatorios/financeiro', 403);
  await check('R03 COORDENADOR permitido em /relatorios/atendimentos', coord, 'GET', '/api/relatorios/atendimentos', 200);

  // R04: POST /agenda por PAIS aceita somente campos seguros e bloqueia status/valor
  await check('R04 PAIS POST /agenda campos seguros', parent, 'POST', '/api/agenda', 200, {
    pacienteId: PARENT_PATIENT, profissionalId: 'prof-1', data: '2026-12-10T10:00:00Z', dataFim: '2026-12-10T11:00:00Z',
  });
  await check('R04 PAIS POST /agenda com status forjado bloqueado', parent, 'POST', '/api/agenda', 403, {
    pacienteId: PARENT_PATIENT, profissionalId: 'prof-1', status: 'PRESENTE',
  });
  await check('R04 PAIS POST /agenda para filho alheio bloqueado', parent, 'POST', '/api/agenda', 403, {
    pacienteId: OTHER_PATIENT, profissionalId: 'prof-1',
  });

  // R09: Exclusões estruturais e gestão de modelos de contrato
  await check('R09 RECEPCAO bloqueado em DELETE /pacientes/:id', recep, 'DELETE', `/api/pacientes/${LINKED_PATIENT}`, 403);
  await check('R09 RECEPCAO bloqueado em DELETE /salas/:id', recep, 'DELETE', '/api/salas/sala-1', 403);
  await check('R09 RECEPCAO bloqueado em DELETE /contratos/:id', recep, 'DELETE', '/api/contratos/c-1', 403);
  await check('R09 FINANCEIRO bloqueado em POST /contratos/modelos', fin, 'POST', '/api/contratos/modelos', 403);
  await check('R09 DIRETOR permitido em DELETE /salas/:id', diretor, 'DELETE', '/api/salas/sala-1', 200);
  await check('R09 COORDENADOR permitido em POST /contratos/modelos', coord, 'POST', '/api/contratos/modelos', 200);

  // R11 & R12: Check-in QR e /auth/me para PAIS
  await check('R11 PAIS permitido em check-in QR do próprio filho', parent, 'POST', '/api/agenda/checkin-qrcode', 200, { pacienteId: PARENT_PATIENT, token: 'x' });
  await check('R11 PAIS bloqueado em check-in QR de outra criança', parent, 'POST', '/api/agenda/checkin-qrcode', 403, { pacienteId: OTHER_PATIENT, token: 'x' });
  await check('R12 PAIS permitido em GET /auth/me', parent, 'GET', '/api/auth/me', 200);

  // Todos os 8 perfis clínicos (incluindo MEDICO): vínculo, autoria, financeiro e materiais
  for (const perfil of ALL_CLINICIANS) {
    const clinician = { id: 'user-clinico', perfil };
    await check(`CLINICO[${perfil}] lê paciente vinculado`, clinician, 'GET', `/api/pacientes/${LINKED_PATIENT}`, 200);
    await check(`CLINICO[${perfil}] bloqueado em paciente alheio`, clinician, 'GET', `/api/pacientes/${OTHER_PATIENT}`, 403);
    await check(`CLINICO[${perfil}] bloqueado em /pacientes/:id/financeiro`, clinician, 'GET', `/api/pacientes/${LINKED_PATIENT}/financeiro`, 403);
    await check(`CLINICO[${perfil}] bloqueado em DELETE /materiais/:id`, clinician, 'DELETE', '/api/materiais/m-1', 403);
    await check(`CLINICO[${perfil}] edita própria evolução`, clinician, 'PUT', '/api/prontuarios/pront-proprio', 200, { observacoes: 'ok' });
    await check(`CLINICO[${perfil}] bloqueado ao editar evolução de colega`, clinician, 'PUT', '/api/prontuarios/pront-colega', 403, { observacoes: 'x' });
    await check(`CLINICO[${perfil}] acessa meus-repasses`, clinician, 'GET', '/api/financeiro/meus-repasses', 200);
    await check(`CLINICO[${perfil}] acessa dossiê PDF de paciente vinculado`, clinician, 'GET', `/api/pacientes/${LINKED_PATIENT}/dossie-pdf`, 200);
    await check(`CLINICO[${perfil}] bloqueado em dossiê PDF de paciente alheio`, clinician, 'GET', `/api/pacientes/${OTHER_PATIENT}/dossie-pdf`, 403);
    await check(`CLINICO[${perfil}] acessa laudo PDF vinculado`, clinician, 'GET', '/api/laudos/laudo-vinc/pdf', 200);
    await check(`CLINICO[${perfil}] bloqueado em laudo PDF alheio`, clinician, 'GET', '/api/laudos/laudo-alheio/pdf', 403);
    await check(`CLINICO[${perfil}] bloqueado ao alterar equipe do paciente`, clinician, 'POST', `/api/pacientes/${LINKED_PATIENT}/equipe`, 403, { profissionalId: 'prof-1' });
  }

  await check('EQUIPE RECEPCAO bloqueado em POST /pacientes/:id/equipe', recep, 'POST', `/api/pacientes/${LINKED_PATIENT}/equipe`, 403, { profissionalId: 'prof-1' });
  await check('EQUIPE COORDENADOR permitido em POST /pacientes/:id/equipe', coord, 'POST', `/api/pacientes/${LINKED_PATIENT}/equipe`, 200, { profissionalId: 'prof-1' });
  await check('DOSSIE RECEPCAO bloqueado em /pacientes/:id/dossie-pdf', recep, 'GET', `/api/pacientes/${LINKED_PATIENT}/dossie-pdf`, 403);

  console.log(`PASS: ${results.length}/${results.length} verificações de rotas e 14 perfis aprovadas.`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
