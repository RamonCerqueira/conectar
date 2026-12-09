const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Executa exclusivamente cenários em memória. Não instancia Prisma nem abre conexão.
const root = process.env.PROJECT_ROOT || path.resolve(__dirname, '..');
const ts = require(path.join(root, 'apps/frontend/node_modules/typescript'));
const previousTsLoader = require.extensions['.ts'];
require.extensions['.ts'] = (module, filename) => module._compile(
  ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
      experimentalDecorators: true, esModuleInterop: true,
    },
  }).outputText,
  filename,
);

let checks = 0;
const verify = (condition, message) => { assert(condition, message); checks++; };
async function main() {
  const { JwtAuthGuard } = require(path.join(root, 'apps/backend/src/modules/auth/guards/jwt-auth.guard.ts'));
  const passport = Object.getPrototypeOf(JwtAuthGuard.prototype);
  const previousAuthentication = passport.canActivate;
  passport.canActivate = async () => true;
  try {
    const guard = new JwtAuthGuard({ getAllAndOverride: () => false }, {});
    const context = (perfil, method, requestPath) => ({
      getHandler: () => null, getClass: () => null,
      switchToHttp: () => ({ getRequest: () => ({
        method, path: requestPath, body: {}, user: { id: 'synthetic-user', perfil },
      }) }),
    });
    const roles = ['COORDENADOR', 'RECEPCAO', 'FINANCEIRO', 'PSICOLOGO',
      'PSICOPEDAGOGO', 'NEUROPSICÓLOGO', 'FONOAUDIOLOGO',
      'TERAPEUTA_OCUPACIONAL', 'PEDAGOGO', 'MEDICO', 'SUPERVISOR'];
    for (const role of roles) {
      for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) {
        for (const route of ['/api/profissionais', '/api/profissionais/synthetic-prof']) {
          await assert.rejects(guard.canActivate(context(role, method, route)),
            error => error.getStatus?.() === 403, `${role} ${method} ${route}`);
          checks++;
        }
      }
      verify(await guard.canActivate(context(role, 'GET', '/api/profissionais')),
        `Leitura existente preservada para ${role}`);
    }
    for (const role of ['ADMINISTRADOR', 'DIRETOR']) {
      for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) {
        verify(await guard.canActivate(context(role, method, '/api/profissionais/synthetic-prof')),
          `Administração pode gerenciar profissionais: ${role}`);
      }
    }
    for (const route of ['/prontuarios/paciente/child', '/avaliacoes/paciente/child',
      '/plano-terapeutico/paciente/child', '/exercicios/paciente/child', '/ia/chat/child',
      '/laudos', '/escolar', '/materiais', '/frequencia']) {
      await assert.rejects(guard.canActivate(context('FINANCEIRO', 'GET', '/api' + route)),
        error => error.getStatus?.() === 403);
      checks++;
    }
    await assert.rejects(guard.canActivate(context('RECEPCAO', 'GET', '/api/prontuarios/paciente/child')),
      error => error.getStatus?.() === 403); checks++;
    await assert.rejects(guard.canActivate(context('PSICOLOGO', 'GET', '/api/relatorios/financeiro')),
      error => error.getStatus?.() === 403); checks++;
    for (const [role, method, route] of [['FINANCEIRO', 'GET', '/API/PRONTUARIOS/paciente/child'],
      ['FINANCEIRO', 'PUT', '/api/PROFISSIONAIS/prof'], ['PSICOLOGO', 'GET', '/api/RELATORIOS/FINANCEIRO']]) {
      await assert.rejects(guard.canActivate(context(role, method, route)), error => error.getStatus?.() === 403);
      checks++;
    }
    await assert.rejects(guard.canActivate(context('FINANCEIRO', 'GET', '/api/pacientes/child')),
      error => error.getStatus?.() === 403); checks++;
    verify(await guard.canActivate(context('FINANCEIRO', 'GET', '/api/pacientes')), 'Seletor administrativo preservado');
    verify(await guard.canActivate(context('FINANCEIRO', 'GET', '/api/pacientes/child/financeiro')), 'Histórico financeiro permanece autorizado');
    verify(await guard.canActivate(context('FINANCEIRO', 'GET', '/api/relatorios/financeiro')), 'Perfil financeiro acessa seu relatório');
    verify(await guard.canActivate(context('PSICOLOGO', 'GET', '/api/prontuarios/paciente/child')), 'Leitura pela equipe clínica preservada');
  } finally {
    passport.canActivate = previousAuthentication;
  }

  const { PerfisGuard } = require(path.join(root, 'apps/backend/src/modules/auth/guards/perfis.guard.ts'));
  const { AuditController } = require(path.join(root, 'apps/backend/src/modules/audit/audit.controller.ts'));
  const { Reflector } = require(path.join(root, 'apps/backend/node_modules/@nestjs/core'));
  const auditGuard = new PerfisGuard(new Reflector());
  for (const role of ['FINANCEIRO', 'RECEPCAO', 'PSICOLOGO', 'COORDENADOR', 'PAIS']) {
    assert.throws(() => auditGuard.canActivate({ getClass: () => AuditController,
      getHandler: () => AuditController.prototype.findAll,
      switchToHttp: () => ({ getRequest: () => ({ user: { perfil: role } }) }),
    }), error => error.getStatus?.() === 403); checks++;
  }
  for (const role of ['ADMINISTRADOR', 'DIRETOR']) {
    verify(auditGuard.canActivate({ getClass: () => AuditController,
      getHandler: () => AuditController.prototype.findAll,
      switchToHttp: () => ({ getRequest: () => ({ user: { perfil: role } }) }),
    }), 'Administração consulta auditoria');
  }
  verify(AuditController.prototype.create === undefined, 'Cliente não pode fabricar evento pela antiga API de auditoria');

  const patientsFile = path.join(root, 'apps/backend/src/modules/pacientes/pacientes.controller.ts');
  const patientsSource = ts.createSourceFile(patientsFile, fs.readFileSync(patientsFile, 'utf8'), ts.ScriptTarget.Latest, true);
  let patientsBody;
  function visitPatients(node) {
    if (ts.isMethodDeclaration(node) && node.name.getText(patientsSource) === 'findAll') patientsBody = node.body.getText(patientsSource);
    ts.forEachChild(node, visitPatients);
  }
  visitPatients(patientsSource);
  const listPatients = vm.runInNewContext(ts.transpileModule(`(async function(query, user) ${patientsBody})`, {
    compilerOptions: { target: ts.ScriptTarget.ES2020 },
  }).outputText);
  const fullList = { data: [{ id: 'child', nome: 'Paciente sintético', cpf: '00000000000', status: 'ATIVO',
    diagnosticos: [{ descricao: 'SENTINELA_CLINICA' }], responsaveis: [{ email: 'private@example.invalid' }] }], meta: { total: 1 } };
  const controller = { pacientesService: { findAll: async () => fullList } };
  const financeList = await listPatients.call(controller, {}, { perfil: 'FINANCEIRO' });
  assert.deepEqual(Object.keys(financeList.data[0]).sort(), ['cpf', 'id', 'nome', 'status']); checks++;
  verify(!JSON.stringify(financeList).includes('SENTINELA_CLINICA') && !JSON.stringify(financeList).includes('private@example.invalid'), 'Dados clínicos/responsáveis excluídos da projeção financeira');
  verify(await listPatients.call(controller, {}, { perfil: 'PSICOLOGO' }) === fullList, 'Contrato clínico da lista preservado');

  const { ProfissionaisService } = require(path.join(root, 'apps/backend/src/modules/profissionais/profissionais.service.ts'));
  let reads = 0;
  const untouched = new ProfissionaisService({});
  untouched.findOne = async () => { reads++; throw new Error('Não acessar persistência'); };
  for (const forbidden of ['usuario', 'usuarioId', 'salas', 'agendamentos', 'bloqueios', 'id', 'criadoEm', '__proto__']) {
    await assert.rejects(untouched.update('synthetic-prof', {
      [forbidden]: { update: { perfil: 'ADMINISTRADOR' } },
    }), error => error.getStatus?.() === 400, `Bloquear ${forbidden}`);
    checks++;
  }
  for (const data of [{ nome: { set: 'Outro nome' } }, { especialidades: [{ connect: 'x' }] },
    { salarioBase: { increment: 1 } }, { salarioBase: -1 }, { comissaoPorcentagem: 101 }, { ativo: 'true' }]) {
    await assert.rejects(untouched.update('synthetic-prof', data), error => error.getStatus?.() === 400);
    checks++;
  }
  verify(reads === 0, 'Dados indevidos são rejeitados antes de acessar persistência');

  const operations = [];
  let transactions = 0;
  const tx = {
    usuario: { update: async args => operations.push(['usuario', args]) },
    profissional: { update: async args => { operations.push(['profissional', args]); return { id: args.where.id }; } },
  };
  const service = new ProfissionaisService({ $transaction: async callback => { transactions++; return callback(tx); } });
  service.findOne = async () => ({ id: 'synthetic-prof', usuarioId: 'linked-user' });
  const result = await service.update('synthetic-prof', {
    nome: 'Nome atualizado', foto: '', especialidades: ['Psicologia'],
    salarioBase: 0, comissaoPorcentagem: 0,
  });
  verify(transactions === 1, 'Conta e profissional usam a mesma transação');
  verify(operations.length === 2, 'Atualiza ambas as entidades sem descartar campos');
  assert.deepEqual(operations[0][1], { where: { id: 'linked-user' }, data: { nome: 'Nome atualizado', foto: '' } });
  checks++;
  assert.deepEqual(operations[1][1].data, { especialidades: ['Psicologia'], salarioBase: 0, comissaoPorcentagem: 0 });
  checks++;
  verify(result.id === 'synthetic-prof', 'Contrato de retorno preservado');

  for (const senha of [undefined, '', 'short', { value: 'SyntheticSecret42!' }, 'x'.repeat(73), 'á'.repeat(37)]) {
    await assert.rejects(untouched.create({ nome: 'Teste', email: 'test@example.invalid', tipo: 'PSICOLOGO', senha }),
      error => error.getStatus?.() === 400);
    checks++;
  }
  let savedAccount;
  const bcrypt = require(path.join(root, 'apps/backend/node_modules/bcrypt'));
  const oldRounds = process.env.BCRYPT_ROUNDS;
  process.env.BCRYPT_ROUNDS = '4';
  try {
    const createTx = {
      usuario: { create: async ({ data }) => { savedAccount = data; return { id: 'new-user' }; } },
      profissional: { create: async () => ({ id: 'new-prof' }) },
    };
    const createService = new ProfissionaisService({
      usuario: { findUnique: async () => null }, $transaction: callback => callback(createTx),
    });
    await createService.create({ nome: 'Teste', email: 'test@example.invalid', tipo: 'PSICOLOGO', senha: 'IndividualSecret42!' });
    verify(savedAccount.senha !== 'IndividualSecret42!', 'Senha inicial não é armazenada em texto');
    verify(await bcrypt.compare('IndividualSecret42!', savedAccount.senha), 'Hash corresponde à senha individual fornecida');
    for (const tipo of ['PSICOLOGO', 'PSICOPEDAGOGO', 'NEUROPSICÓLOGO', 'FONOAUDIOLOGO', 'TERAPEUTA_OCUPACIONAL', 'PEDAGOGO', 'MEDICO']) {
      await createService.create({ nome: 'Teste', email: 'test@example.invalid', tipo, senha: 'IndividualSecret42!' });
      verify(savedAccount.perfil === tipo, 'Perfil de acesso corresponde ao tipo clínico');
    }
    await assert.rejects(createService.create({ nome: 'Teste', email: 'test@example.invalid', tipo: 'OUTRO', senha: 'IndividualSecret42!' }),
      error => error.getStatus?.() === 400); checks++;
  } finally {
    if (oldRounds === undefined) delete process.env.BCRYPT_ROUNDS;
    else process.env.BCRYPT_ROUNDS = oldRounds;
  }

  // Exercita o handler real do modal: falha não pode limpar dados do cadastro.
  const modalFile = path.join(root, 'apps/frontend/src/components/pages/profissionais/profissional-modal.tsx');
  const modalSource = ts.createSourceFile(modalFile, fs.readFileSync(modalFile, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const modalContext = { TextEncoder };
  let submitFunction;
  function visitModal(node) {
    if (ts.isVariableDeclaration(node)) {
      if (node.name.getText(modalSource) === 'handleSubmit') submitFunction = node.initializer.getText(modalSource);
      if (ts.isArrayBindingPattern(node.name) && ts.isCallExpression(node.initializer) &&
          node.initializer.expression.getText(modalSource) === 'useState') {
        const [state, setter] = node.name.elements.map(element => element.name.getText(modalSource));
        modalContext[state] = vm.runInNewContext(`(${node.initializer.arguments[0].getText(modalSource)})`);
        modalContext[setter] = value => { modalContext[state] = value; };
      }
    }
    ts.forEachChild(node, visitModal);
  }
  visitModal(modalSource);
  verify(Boolean(submitFunction), 'Handler de cadastro encontrado');
  const submit = vm.runInNewContext(ts.transpileModule(`(${submitFunction})`, {
    compilerOptions: { target: ts.ScriptTarget.ES2020 },
  }).outputText, modalContext);
  Object.assign(modalContext, { nome: 'Nome sintético', email: 'test@example.invalid', senha: 'IndividualSecret42!',
    onSubmit: async () => false });
  await submit({ preventDefault() {} });
  verify(modalContext.nome === 'Nome sintético' && modalContext.senha === 'IndividualSecret42!', 'Falha preserva nome e senha do formulário');
  verify(modalContext.saving === false, 'Falha libera nova tentativa');
  let payload;
  modalContext.onSubmit = async value => { payload = value; return true; };
  await submit({ preventDefault() {} });
  verify(payload.senha === 'IndividualSecret42!', 'Modal envia a senha individual');
  verify(modalContext.nome === '' && modalContext.senha === '', 'Somente sucesso limpa o cadastro');

  const { escapeHtml } = require(path.join(root, 'apps/frontend/src/lib/html.ts'));
  const file = path.join(root, 'apps/frontend/src/components/pages/contratos-page.tsx');
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let printFunction;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === 'handlePrintBlank') printFunction = node.initializer.getText(source);
    ts.forEachChild(node, visit);
  }
  visit(source);
  verify(Boolean(printFunction), 'Testa o handler real de impressão');
  let rendered = '';
  const print = vm.runInNewContext(ts.transpileModule(`(${printFunction})`, {
    compilerOptions: { target: ts.ScriptTarget.ES2020 },
  }).outputText, {
    escapeHtml,
    window: { open: () => ({ document: { write: value => { rendered = value; }, close() {} } }) },
  });
  const title = '</title><script>globalThis.injected=true</script><img src=x onerror=alert(1)>';
  const content = '<svg onload=alert(1)>& "Contrato"\nLinha seguinte';
  print({ titulo: title, conteudo: content });
  verify(!rendered.includes(title) && !rendered.includes(content), 'Dados persistidos não entram como HTML bruto');
  verify(rendered.includes(escapeHtml(title)), 'Título malicioso vira texto');
  verify(rendered.includes(escapeHtml(content)), 'Conteúdo malicioso vira texto');
  verify((rendered.match(/<script>/g) || []).length === 1, 'Somente o script estático de impressão permanece');
  verify(!rendered.includes('<svg') && !rendered.includes('<img'), 'Nenhum elemento injetado é criado no documento');
  verify(rendered.includes('\nLinha seguinte'), 'Quebras de linha do contrato são preservadas');
  print({ titulo: 'Contrato & autorização', conteudo: 'Cláusula primeira: atenção à família.' });
  verify(rendered.includes('Cláusula primeira: atenção à família.'), 'Acentos e conteúdo legítimo preservados');
  console.log(`PASS: ${checks} verificações de permissões, projeção financeira, auditoria, cadastro/senha individual, nested writes, transação e impressão segura (somente memória).`);
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => {
  if (previousTsLoader) require.extensions['.ts'] = previousTsLoader;
  else delete require.extensions['.ts'];
});
