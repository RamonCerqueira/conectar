const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.PROJECT_ROOT || path.resolve(__dirname, '..');
const databaseUrl = process.env.DATABASE_URL;
const databaseName = databaseUrl && new URL(databaseUrl).pathname.slice(1);
if (!/^conectar_audit_\d{8}_\d+$/.test(databaseName || '')) {
  throw new Error('Este teste exige banco sintético com nome conectar_audit_DATA_NUMERO.');
}
const base = process.env.TEST_API_BASE;
if (!/^http:\/\/127\.0\.0\.1:\d+\/api$/.test(base || '')) throw new Error('API de teste deve ser localhost.');
const storage = process.env.STORAGE_PATH;
if (!storage?.startsWith('/root/conectar-audit-work/')) throw new Error('Storage deve estar no sandbox.');
const { PrismaClient } = require(path.join(root, 'apps/backend/node_modules/@prisma/client'));
const bcrypt = require(path.join(root, 'apps/backend/node_modules/bcrypt'));
const db = new PrismaClient({ datasources: { db: { url: databaseUrl } } });
let checks = 0;
async function request(route, token, method = 'GET', body, expected = 200, extraHeaders = {}) {
  const response = await fetch(base + route, {
    method, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), ...extraHeaders },
    body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
  });
  const text = await response.text();
  assert.equal(response.status, expected, `${method} ${route}: ${response.status} ${text.slice(0, 250)}`);
  checks++;
  if (!response.headers.get('content-type')?.includes('application/json')) return text;
  return JSON.parse(text);
}
async function main() {
  const [{ current_database: actual }] = await db.$queryRaw`SELECT current_database()`;
  assert.equal(actual, databaseName, 'Confirmar banco real antes de qualquer escrita');
  assert.equal(await db.usuario.count(), 0, 'Somente um schema vazio pode receber este teste');
  const password = 'SyntheticClinicalScope42!';
  const hash = await bcrypt.hash(password, 4);
  const actors = {};
  for (const [key, role] of [['admin', 'ADMINISTRADOR'], ['coord', 'COORDENADOR'],
    ['a', 'PSICOLOGO'], ['b', 'FONOAUDIOLOGO'], ['outsider', 'PSICOPEDAGOGO']]) {
    const row = await db.usuario.create({ data: { nome: `AUDIT-${key}`, email: `${key}@audit.example.invalid`, senha: hash, perfil: role } });
    const auth = await request('/auth/login', null, 'POST', { email: row.email, password });
    actors[key] = { ...row, token: auth.accessToken };
  }
  for (const key of ['a', 'b', 'outsider']) {
    actors[key].professional = await db.profissional.create({ data: { usuarioId: actors[key].id,
      tipo: actors[key].perfil, especialidade: 'Especialidade sintética', especialidades: [] } });
  }
  for (const [key, role, ip] of [['finance', 'FINANCEIRO', '192.0.2.200'], ['director', 'DIRETOR', '192.0.2.201']]) {
    const row = await db.usuario.create({ data: { nome: `AUDIT-${key}`, email: `${key}@audit.example.invalid`, senha: hash, perfil: role } });
    const auth = await request('/auth/login', null, 'POST', { email: row.email, password }, 200, { 'X-Forwarded-For': ip });
    actors[key] = { ...row, token: auth.accessToken };
  }
  const patients = {};
  const today = new Date();
  for (const name of ['soloA', 'shared', 'soloB', 'unassigned', 'cancelled', 'historicA']) {
    patients[name] = await db.paciente.create({ data: { nome: `AUDIT-${name}`,
      dataNascimento: new Date(Date.UTC(2018, today.getUTCMonth(), today.getUTCDate())) } });
  }
  let appointmentOffset = 0;
  async function appointment(child, actor, status = 'AGENDADO') {
    const date = new Date(Date.now() + (24 + appointmentOffset++ * 2) * 3600000);
    return db.agendamento.create({ data: { pacienteId: patients[child].id,
      profissionalId: actors[actor].professional.id, data: date,
      dataFim: new Date(date.getTime() + 3600000), status } });
  }
  await appointment('soloA', 'a');
  await appointment('shared', 'a');
  const sharedB = await appointment('shared', 'b');
  const soloB = await appointment('soloB', 'b');
  await appointment('cancelled', 'a', 'CANCELADO');
  const sharedNoteA = await db.prontuario.create({ data: { pacienteId: patients.shared.id,
    profissionalId: actors.a.professional.id, observacoes: 'Nota sintética A' } });
  const sharedNoteB = await db.prontuario.create({ data: { pacienteId: patients.shared.id,
    profissionalId: actors.b.professional.id, observacoes: 'Nota sintética B' } });
  await db.prontuario.create({ data: { pacienteId: patients.historicA.id,
    profissionalId: actors.a.professional.id, observacoes: 'Vínculo histórico sintético' } });
  const ids = value => value.data.map(row => row.id).sort();
  assert.deepEqual(ids(await request('/pacientes?limit=100', actors.a.token)),
    [patients.soloA.id, patients.shared.id, patients.historicA.id].sort()); checks++;
  assert.deepEqual(ids(await request('/pacientes?limit=100', actors.b.token)),
    [patients.soloB.id, patients.shared.id].sort()); checks++;
  assert.equal((await request('/pacientes', actors.outsider.token)).meta.total, 0); checks++;
  assert.equal((await request('/pacientes', actors.coord.token)).meta.total, 6); checks++;
  assert.equal((await request('/pacientes', actors.director.token)).meta.total, 6); checks++;
  assert.equal((await request('/pacientes?limit=1&page=2', actors.a.token)).meta.total, 3); checks++;
  const search = await request('/pacientes?busca=soloB', actors.a.token);
  assert.equal(search.meta.total, 0); checks++;
  for (const actor of ['a', 'b']) {
    await request(`/pacientes/${patients.shared.id}`, actors[actor].token);
    const notes = await request(`/prontuarios/paciente/${patients.shared.id}`, actors[actor].token);
    assert.equal(notes.length, 2); checks++;
  }
  await request(`/pacientes/${patients.soloB.id}`, actors.a.token, 'GET', undefined, 403);
  await request(`/pacientes/${patients.cancelled.id}`, actors.a.token, 'GET', undefined, 403);
  await request(`/pacientes/${patients.historicA.id}`, actors.a.token);
  await request(`/prontuarios/${sharedNoteB.id}`, actors.a.token);
  await request(`/prontuarios/${sharedNoteB.id}`, actors.a.token, 'PUT', { observacoes: 'Não pode editar nota de colega' }, 403);
  await request(`/prontuarios/${sharedNoteA.id}`, actors.a.token, 'PUT', { observacoes: 'Atualização sintética legítima' });
  await request(`/prontuarios/${sharedNoteA.id}`, actors.a.token, 'PUT', { profissional: { update: { usuario: { update: { perfil: 'ADMINISTRADOR' } } } } }, 400);
  assert.equal((await db.usuario.findUnique({ where: { id: actors.a.id } })).perfil, 'PSICOLOGO'); checks++;
  await request(`/agenda/${soloB.id}`, actors.a.token, 'GET', undefined, 403);
  await request(`/agenda/${sharedB.id}`, actors.a.token);
  await request(`/agenda/${sharedB.id}/status`, actors.a.token, 'PATCH', { status: 'CONFIRMADO' }, 403);
  await request(`/agenda/${sharedB.id}/status`, actors.b.token, 'PATCH', { status: 'CONFIRMADO' });
  const start = new Date(Date.now() + 14 * 86400000);
  const appointmentBody = { pacienteId: patients.soloB.id, profissionalId: actors.a.professional.id,
    data: start.toISOString(), dataFim: new Date(start.getTime() + 3600000).toISOString() };
  await request('/agenda', actors.a.token, 'POST', appointmentBody, 403);
  await request(`/pacientes/${patients.soloB.id}`, actors.a.token, 'GET', undefined, 403);
  const { io } = require(path.join(root, 'apps/frontend/node_modules/socket.io-client'));
  const socket = io(base.replace(/\/api$/, ''), { autoConnect: false, transports: ['websocket'],
    auth: { accessToken: actors.outsider.token }, reconnection: false, timeout: 5000 });
  let linkedByCoordinator;
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Socket de teste não conectou')), 6000);
      socket.once('connect', () => { clearTimeout(timer); resolve(); });
      socket.once('connect_error', error => { clearTimeout(timer); reject(error); });
      socket.connect();
    });
    const notification = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Evento de agenda não recebido')), 6000);
      socket.once('agendamento:novo', payload => { clearTimeout(timer); resolve(payload); });
    });
    linkedByCoordinator = await request('/agenda', actors.coord.token, 'POST', appointmentBody, 201);
    assert.deepEqual(await notification, { atualizar: true }, 'Socket alheio recebe somente invalidação, nunca dados do paciente'); checks++;
  } finally { socket.disconnect(); }
  await request(`/pacientes/${patients.soloB.id}`, actors.a.token);
  await request(`/pacientes/${patients.soloB.id}`, actors.b.token);
  await request(`/agenda/${linkedByCoordinator.id}/status`, actors.coord.token, 'PATCH', { status: 'CANCELADO' });
  await request(`/pacientes/${patients.soloB.id}`, actors.a.token, 'GET', undefined, 403);
  console.log('PASS vínculos N:N: paciente compartilhado acessível por A/B; coordenação acessa todos; buscas, contagens, autoria e IDs alheios protegidos.');

  const uploads = path.join(storage, 'uploads'); fs.mkdirSync(uploads, { recursive: true });
  for (const [name, child] of [['a', 'soloA'], ['b', 'soloB'], ['shared', 'shared']]) {
    fs.writeFileSync(path.join(uploads, `${name}.pdf`), '%PDF-1.4\nARQUIVO SINTETICO');
    await db.arquivo.create({ data: { pacienteId: patients[child].id, nome: name, nomeOriginal: name + '.pdf',
      caminho: `/storage/uploads/${name}.pdf`, tipo: 'DOCUMENTO', mimeType: 'application/pdf', tamanho: 27 } });
  }
  const visibleFiles = await request('/arquivos', actors.a.token);
  assert(!visibleFiles.some(item => item.pacienteId === patients.soloB.id)); checks++;
  const download = name => '/arquivos/download?path=' + encodeURIComponent(`/storage/uploads/${name}.pdf`);
  await request(download('shared'), actors.a.token);
  await request(download('shared'), actors.b.token);
  await request(download('b'), actors.a.token, 'GET', undefined, 403);
  await request('/exercicios', actors.a.token, 'POST', { pacienteId: patients.soloA.id,
    titulo: 'Tentativa de anexar arquivo alheio', tipo: 'pdf', url: '/storage/uploads/b.pdf' }, 403);
  await request('/exercicios', actors.a.token, 'POST', { pacienteId: patients.shared.id,
    titulo: 'Arquivo compartilhado legítimo', tipo: 'pdf', url: '/storage/uploads/shared.pdf' }, 201);
  const beforeUpload = fs.readdirSync(uploads).length;
  const unauthorized = new FormData(); unauthorized.set('pacienteId', patients.soloB.id);
  unauthorized.set('file', new Blob(['%PDF-1.4\nSINTETICO'], { type: 'application/pdf' }), 'test.pdf');
  await request('/arquivos/upload', actors.a.token, 'POST', unauthorized, 403);
  assert.equal(fs.readdirSync(uploads).length, beforeUpload, 'Upload recusado não deixa arquivo órfão'); checks++;
  const valid = new FormData(); valid.set('pacienteId', patients.shared.id);
  valid.set('file', new Blob(['%PDF-1.4\nCOMPARTILHADO'], { type: 'application/pdf' }), 'shared-upload.pdf');
  const uploaded = await request('/arquivos/upload', actors.a.token, 'POST', valid, 201);
  await request('/arquivos/download?path=' + encodeURIComponent(uploaded.caminho), actors.b.token);
  console.log('PASS documentos: compartilhamento legítimo N:N, bloqueio de arquivo alheio, anti-reatribuição e limpeza de multipart recusado.');

  const plan = await request('/plano-terapeutico', actors.coord.token, 'POST', { pacienteId: patients.shared.id, titulo: 'Plano sintético' }, 201);
  const privatePlan = await db.planoTerapeutico.create({ data: { pacienteId: patients.soloB.id, titulo: 'Plano B' } });
  await request(`/plano-terapeutico/${privatePlan.id}/metas`, actors.a.token, 'POST', { objetivo: 'Não autorizado' }, 403);
  const goal = await request(`/plano-terapeutico/${plan.id}/metas`, actors.a.token, 'POST', { objetivo: 'Objetivo sintético' }, 201);
  await request(`/plano-terapeutico/metas/${goal.id}/progresso`, actors.b.token, 'PATCH', { progresso: 55, nota: 'Colaboração sintética B' });
  const count = await db.historicoProgresso.count({ where: { metaId: goal.id } });
  // Somente banco vazio sintético, confirmado acima. Falha injetada na segunda etapa do service real.
  await db.$executeRawUnsafe(`CREATE FUNCTION audit_fail_progress() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.progresso = 77 THEN RAISE EXCEPTION 'audit_rollback'; END IF; RETURN NEW; END $$`);
  await db.$executeRawUnsafe(`CREATE TRIGGER audit_fail_progress BEFORE UPDATE ON metas_terapeuticas FOR EACH ROW EXECUTE FUNCTION audit_fail_progress()`);
  await request(`/plano-terapeutico/metas/${goal.id}/progresso`, actors.b.token, 'PATCH', { progresso: 77, nota: 'Deve reverter' }, 500);
  assert.equal(await db.historicoProgresso.count({ where: { metaId: goal.id } }), count); checks++;
  assert.equal((await db.metaTerapeutica.findUnique({ where: { id: goal.id } })).progresso, 55); checks++;
  await request(`/plano-terapeutico/metas/${goal.id}/progresso`, actors.a.token, 'PATCH', { progresso: 101 }, 400);
  await request(`/plano-terapeutico/metas/${goal.id}/progresso`, actors.outsider.token, 'PATCH', { progresso: 50 }, 403);
  console.log('PASS PostgreSQL real isolado: histórico e meta revertem juntos sob falha injetada; ambos os profissionais vinculados podem colaborar.');

  const dashboard = await request('/dashboard', actors.a.token);
  assert.equal(dashboard.financeiroVisivel, false); assert.equal(dashboard.pagamentosPendentes, null); checks += 2;
  assert.equal(dashboard.evolucaoFinanceira.length, 0); checks++;
  await request('/dashboard/financeiro', actors.a.token, 'GET', undefined, 403);
  await request('/relatorios/financeiro', actors.a.token, 'GET', undefined, 403);
  const report = await request('/relatorios/pacientes', actors.a.token);
  assert.equal(report.total, 3); checks++;
  const schedule = await request('/agenda', actors.a.token);
  assert(schedule.every(item => [patients.soloA.id, patients.shared.id, patients.historicA.id].includes(item.pacienteId))); checks++;
  const room = await db.sala.create({ data: { nome: 'AUDIT-ROOM' } });
  await db.agendamento.update({ where: { id: soloB.id }, data: { salaId: room.id, data: new Date(), dataFim: new Date(Date.now() + 3600000) } });
  const rooms = await request('/salas', actors.a.token);
  assert(rooms.every(item => !JSON.stringify(item.agendaHoje).includes(patients.soloB.nome))); checks++;
  const model = await db.modeloLaudo.create({ data: { nome: 'Modelo sintético', tipo: 'audit', conteudo: 'Template' } });
  const alienReport = await db.laudo.create({ data: { pacienteId: patients.soloB.id, modeloId: model.id, conteudo: 'Relatório B sintético' } });
  await db.laudo.create({ data: { pacienteId: patients.shared.id, modeloId: model.id, conteudo: 'Relatório compartilhado sintético' } });
  const visibleReports = await request('/laudos', actors.a.token);
  assert.equal(visibleReports.length, 1); assert.equal(visibleReports[0].pacienteId, patients.shared.id); checks += 2;
  await request(`/laudos/${alienReport.id}`, actors.a.token, 'PUT', { conteudo: 'Não autorizado' }, 403);
  const alienSchool = await db.contatoEscolar.create({ data: { pacienteId: patients.soloB.id, escola: 'Escola B' } });
  await db.contatoEscolar.create({ data: { pacienteId: patients.shared.id, escola: 'Escola compartilhada' } });
  assert.equal((await request('/escolar', actors.a.token)).length, 1); checks++;
  await request(`/escolar/contatos/${alienSchool.id}`, actors.a.token, 'DELETE', undefined, 403);
  await request('/escolar/reunioes', actors.a.token, 'POST', { contatoId: alienSchool.id, participantes: [] }, 403);
  await db.frequencia.create({ data: { pacienteId: patients.shared.id, agendamentoId: sharedB.id, status: 'PRESENTE' } });
  const alienAttendance = await db.frequencia.create({ data: { pacienteId: patients.soloB.id, agendamentoId: soloB.id, status: 'PRESENTE' } });
  assert.equal((await request('/frequencia', actors.a.token)).length, 1); checks++;
  await request(`/frequencia/${alienAttendance.id}`, actors.a.token, 'PUT', { status: 'FALTOU' }, 403);
  await db.responsavel.create({ data: { pacienteId: patients.shared.id, nome: 'Responsável sintético',
    email: 'parent@audit.example.invalid', senhaPortal: hash, ativoPortal: true, grauParent: 'MAE' } });
  const parent = await request('/auth/login-responsavel', null, 'POST', { email: 'parent@audit.example.invalid', password });
  await request(`/pacientes/${patients.shared.id}`, parent.accessToken);
  await request(`/pacientes/${patients.soloB.id}`, parent.accessToken, 'GET', undefined, 403);
  await request(download('shared'), parent.accessToken);
  await request(download('b'), parent.accessToken, 'GET', undefined, 403);
  // Atualização de responsáveis/diagnósticos: API e PostgreSQL reais, somente fixtures.
  const family = await db.responsavel.findFirst({ where: { pacienteId: patients.shared.id } });
  const edited = await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', {
    responsaveis: [{ nome: 'Responsável corrigido', email: family.email, grauParent: 'MAE', isPrincipal: true }],
    diagnosticos: [{ cid: 'SYNTHETIC', descricao: 'Diagnóstico exclusivamente sintético' }],
  });
  assert.equal(edited.responsaveis.length, 1); checks++;
  assert.equal(edited.responsaveis[0].id, family.id); checks++;
  assert.equal(edited.responsaveis[0].nome, 'Responsável corrigido'); checks++;
  assert(!('senhaPortal' in edited.responsaveis[0])); checks++;
  const savedFamily = await db.responsavel.findUnique({ where: { id: family.id } });
  assert.equal(savedFamily.senhaPortal, hash); assert.equal(savedFamily.ativoPortal, true); checks += 2;
  const diagnosis = edited.diagnosticos[0];
  const updatedById = await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', {
    responsaveis: [{ id: family.id, nome: 'Nome por ID', email: family.email, grauParent: 'MAE' }],
    diagnosticos: [{ id: diagnosis.id, cid: 'SYNTHETIC2', descricao: 'Correção sintética' }],
  });
  assert.equal(updatedById.diagnosticos.length, 1); checks++;
  assert.equal(updatedById.diagnosticos[0].id, diagnosis.id); checks++;
  assert.equal(updatedById.diagnosticos[0].cid, 'SYNTHETIC2'); checks++;
  await request(`/pacientes/${patients.shared.id}`, parent.accessToken);
  const alienFamily = await db.responsavel.create({ data: { pacienteId: patients.soloB.id,
    nome: 'Outra família sintética', grauParent: 'PAI' } });
  await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', {
    nome: 'Não deve persistir', responsaveis: [{ id: alienFamily.id, nome: 'Não autorizado', grauParent: 'PAI', isPrincipal: true }],
  }, 400);
  assert.equal((await db.paciente.findUnique({ where: { id: patients.shared.id } })).nome, patients.shared.nome); checks++;
  assert.equal((await db.responsavel.findUnique({ where: { id: family.id } })).isPrincipal, true); checks++;
  await request(`/pacientes/${patients.soloB.id}`, actors.coord.token, 'PUT', {
    diagnosticos: [{ id: diagnosis.id, descricao: 'Diagnóstico alheio' }],
  }, 400);
  await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', {
    responsaveis: [{ id: family.id, nome: 'Não pode ativar portal pelo cadastro', grauParent: 'MAE', ativoPortal: true }],
  }, 400);
  await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', {
    responsaveis: [{ id: family.id, nome: 'Duplicado', grauParent: 'MAE' }, { id: family.id, nome: 'Duplicado', grauParent: 'MAE' }],
  }, 400);
  const untouched = await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', { responsaveis: [], diagnosticos: [] });
  assert.equal(untouched.responsaveis.length, 1); assert.equal(untouched.diagnosticos.length, 1); checks += 2;
  await db.$executeRawUnsafe(`CREATE FUNCTION audit_fail_patient_update() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.descricao = 'audit_fail_patient_update' THEN RAISE EXCEPTION 'audit_patient_rollback'; END IF; RETURN NEW; END $$`);
  await db.$executeRawUnsafe(`CREATE TRIGGER audit_fail_patient_update BEFORE INSERT ON diagnosticos FOR EACH ROW EXECUTE FUNCTION audit_fail_patient_update()`);
  await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', {
    responsaveis: [{ id: family.id, nome: 'Falha não deve persistir', grauParent: 'MAE' }],
    diagnosticos: [{ descricao: 'audit_fail_patient_update' }],
  }, 500);
  assert.equal((await db.responsavel.findUnique({ where: { id: family.id } })).nome, 'Nome por ID'); checks++;
  assert.equal(await db.diagnostico.count({ where: { pacienteId: patients.shared.id } }), 1); checks++;
  await db.$executeRawUnsafe(`DROP TRIGGER audit_fail_patient_update ON diagnosticos`);
  await db.$executeRawUnsafe(`DROP FUNCTION audit_fail_patient_update()`);
  for (let index = 0; index < 3; index++) {
    await request(`/pacientes/${patients.shared.id}`, actors.coord.token, 'PUT', {
      responsaveis: [{ nome: `Familiar sintético ${index}`, grauParent: 'OUTRO' }],
    });
  }
  const addFamily = nome => fetch(base + `/pacientes/${patients.shared.id}`, { method: 'PUT',
    headers: { Authorization: `Bearer ${actors.coord.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ responsaveis: [{ nome, grauParent: 'OUTRO' }] }) });
  const additions = await Promise.all([addFamily('Concorrente A'), addFamily('Concorrente B')]);
  assert.deepEqual(additions.map(result => result.status).sort(), [200, 400]); checks++;
  assert.equal(await db.responsavel.count({ where: { pacienteId: patients.shared.id } }), 5); checks++;
  console.log('PASS cadastro em PostgreSQL: responsáveis/diagnósticos persistem com IDs e portal preservados; IDs alheios/campos extras rejeitados; rollback e limite concorrente de cinco confirmados.');
  const administrative = await request('/pacientes', actors.finance.token);
  assert(administrative.data.every(item => Object.keys(item).sort().join(',') === 'cpf,id,nome,status')); checks++;
  await request(`/prontuarios/paciente/${patients.shared.id}`, actors.finance.token, 'GET', undefined, 403);
  await request('/relatorios/financeiro', actors.finance.token);
  await request('/audit', actors.a.token, 'GET', undefined, 403);
  await request('/audit', actors.admin.token);
  await request('/audit', actors.admin.token, 'POST', { acao: 'FORJADO' }, 404);
  // A trilha é escrita após finish; aguardar apenas sua persistência, sem chamar provedores.
  let auditRows = [];
  for (let attempt = 0; attempt < 20; attempt++) {
    auditRows = await db.auditLog.findMany({ where: { usuarioId: actors.a.id } });
    if (auditRows.some(row => row.acao === 'DENIED') && auditRows.some(row => row.acao === 'LOGIN')) break;
    await new Promise(resolve => setTimeout(resolve, 25));
  }
  assert(auditRows.some(row => row.acao === 'LOGIN' && row.recurso === 'auth')); checks++;
  assert(auditRows.some(row => row.acao === 'VIEW' && row.recurso === 'prontuarios')); checks++;
  assert(auditRows.some(row => row.acao === 'UPDATE' && row.recurso === 'prontuarios')); checks++;
  assert(auditRows.some(row => row.acao === 'DENIED' && row.dados.httpStatus === 403)); checks++;
  const auditJson = JSON.stringify(auditRows);
  for (const secret of [password, actors.a.token, 'Atualização sintética legítima']) {
    assert(!auditJson.includes(secret)); checks++;
  }
  const parentAudit = await db.auditLog.findMany({ where: { usuarioId: null, recurso: 'auth', acao: 'LOGIN' } });
  assert(parentAudit.some(row => row.dados.perfil === 'PAIS' && row.dados.responsavelId)); checks++;
  console.log('PASS auditoria automática: login, acesso, alteração e 403 com identidade do servidor; responsável sem FK de funcionário; senha/token/conteúdo clínico ausentes da trilha.');
  await request('/profissionais', actors.admin.token, 'POST', { nome: 'Sem senha', email: 'missing@audit.example.invalid', tipo: 'PSICOLOGO' }, 400);
  await request('/profissionais', actors.admin.token, 'POST', { nome: 'Email inválido', email: 'nome@instituto,net,br',
    tipo: 'PSICOLOGO', senha: 'IndividualSynthetic42!' }, 400);
  const created = await request('/profissionais', actors.admin.token, 'POST', { nome: 'Nova conta sintética',
    email: 'new@audit.example.invalid', tipo: 'FONOAUDIOLOGO', senha: 'IndividualSynthetic42!' }, 201);
  const createdUser = await db.usuario.findUnique({ where: { id: created.usuarioId } });
  assert.equal(createdUser.perfil, 'FONOAUDIOLOGO'); checks++;
  assert(await bcrypt.compare('IndividualSynthetic42!', createdUser.senha)); checks++;
  await request(`/profissionais/${created.id}`, actors.admin.token, 'PUT', { email: 'nome@instituto,net,br' }, 400);
  assert.equal((await db.usuario.findUnique({ where: { id: createdUser.id } })).email, createdUser.email); checks++;
  const doctor = await request('/profissionais', actors.admin.token, 'POST', { nome: 'Médico sintético',
    email: 'doctor@audit.example.invalid', tipo: 'MEDICO', senha: 'IndividualSynthetic42!' }, 201);
  const doctorUser = await db.usuario.findUnique({ where: { id: doctor.usuarioId } });
  assert.equal(doctorUser.perfil, 'MEDICO'); checks++;
  const doctorLogin = await request('/auth/login', null, 'POST', { email: doctorUser.email, password: 'IndividualSynthetic42!' },
    200, { 'X-Forwarded-For': '192.0.2.203' });
  await request(`/pacientes/${patients.shared.id}`, doctorLogin.accessToken, 'GET', undefined, 403);
  const dateDoctor = new Date(Date.now() + 26 * 86400000);
  await request('/agenda', actors.coord.token, 'POST', { pacienteId: patients.shared.id, profissionalId: doctor.id,
    data: dateDoctor.toISOString(), dataFim: new Date(dateDoctor.getTime() + 3600000).toISOString() }, 201);
  await request(`/prontuarios/paciente/${patients.shared.id}`, doctorLogin.accessToken);
  await request(`/pacientes/${patients.soloB.id}`, doctorLogin.accessToken, 'GET', undefined, 403);
  await request(`/prontuarios/${sharedNoteA.id}`, doctorLogin.accessToken, 'PUT', { observacoes: 'Sem autoria' }, 403);
  await request('/relatorios/financeiro', doctorLogin.accessToken, 'GET', undefined, 403);
  await request(`/usuarios/${doctorUser.id}`, actors.admin.token, 'PUT', { ativo: false });
  assert(!(await request('/profissionais', actors.admin.token)).some(row => row.id === doctor.id)); checks++;
  console.log('PASS médico: perfil próprio, senha individual, vínculo obrigatório, sigilo entre pacientes/autores e conta inativa fora da seleção de profissionais.');
  // Rotação concorrente e rollback do service real, sempre no banco sintético.
  const login = await fetch(base + '/auth/login', { method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '192.0.2.202' },
    body: JSON.stringify({ email: actors.a.email, password }) });
  assert.equal(login.status, 200); checks++;
  const cookie = login.headers.get('set-cookie').split(';')[0];
  const refresh = () => fetch(base + '/auth/refresh', { method: 'POST',
    headers: { Cookie: cookie, 'Content-Type': 'application/json' }, body: '{}' });
  const rotations = await Promise.all([refresh(), refresh()]);
  assert.deepEqual(rotations.map(response => response.status).sort(), [200, 401]); checks++;
  const winnerCookie = rotations.find(response => response.status === 200).headers.get('set-cookie').split(';')[0];
  const winnerToken = decodeURIComponent(winnerCookie.split('=').slice(1).join('='));
  await db.$executeRawUnsafe(`CREATE FUNCTION audit_fail_refresh() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'audit_refresh_rollback'; END $$`);
  await db.$executeRawUnsafe(`CREATE TRIGGER audit_fail_refresh BEFORE INSERT ON refresh_tokens FOR EACH ROW EXECUTE FUNCTION audit_fail_refresh()`);
  const failedRefresh = await fetch(base + '/auth/refresh', { method: 'POST',
    headers: { Cookie: winnerCookie, 'Content-Type': 'application/json' }, body: '{}' });
  assert.equal(failedRefresh.status, 500); checks++;
  assert(await db.refreshToken.findUnique({ where: { token: winnerToken } })); checks++;
  await db.$executeRawUnsafe(`DROP TRIGGER audit_fail_refresh ON refresh_tokens`);
  await db.$executeRawUnsafe(`DROP FUNCTION audit_fail_refresh()`);
  await request(`/usuarios/${actors.a.id}/senha`, actors.a.token, 'PUT', { senhaAtual: password, novaSenha: 'ChangedSynthetic42!' });
  assert.equal(await db.refreshToken.count({ where: { usuarioId: actors.a.id } }), 0); checks++;
  await request('/auth/refresh', null, 'POST', {}, 401, { Cookie: winnerCookie });
  await request(`/usuarios/${actors.b.id}`, actors.admin.token, 'PUT', { ativo: false });
  assert.equal(await db.refreshToken.count({ where: { usuarioId: actors.b.id } }), 0); checks++;
  await request('/pacientes', actors.b.token, 'GET', undefined, 401);
  console.log('PASS sessão em PostgreSQL: um sucessor em corrida de refresh; falha de insert reverte consumo; senha/desativação revogam refresh tokens.');
  const legacyDoctor = await db.usuario.create({ data: { nome: 'Legado médico sintético', email: 'legacy-doctor@audit.example.invalid',
    senha: hash, perfil: 'PSICOLOGO' } });
  const explicitDirector = await db.usuario.create({ data: { nome: 'Direção com profissão sintética', email: 'legacy-director@audit.example.invalid',
    senha: hash, perfil: 'DIRETOR' } });
  await db.profissional.create({ data: { usuarioId: legacyDoctor.id, tipo: 'MEDICO', especialidades: [] } });
  await db.profissional.create({ data: { usuarioId: explicitDirector.id, tipo: 'MEDICO', especialidades: [] } });
  const correction = fs.readFileSync(path.join(root, 'apps/backend/prisma/migrations/20261208210100_corrigir_perfil_clinico/migration.sql'), 'utf8');
  await db.$executeRawUnsafe(correction);
  assert.equal((await db.usuario.findUnique({ where: { id: legacyDoctor.id } })).perfil, 'MEDICO'); checks++;
  assert.equal((await db.usuario.findUnique({ where: { id: explicitDirector.id } })).perfil, 'DIRETOR'); checks++;
  console.log('PASS migração de legado: perfil padrão de médico corrigido e escolha administrativa explícita preservada.');
  console.log(`CLINICAL_SCOPE_INTEGRATION_PASS: ${checks} verificações HTTP/SQL com dados exclusivamente sintéticos. Nenhum envio externo.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => db.$disconnect());
