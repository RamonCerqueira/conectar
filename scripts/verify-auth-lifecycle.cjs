const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.PROJECT_ROOT || path.resolve(__dirname, '..');
const ts = require(path.join(root, 'apps/frontend/node_modules/typescript'));
const backendRequire = name => require(path.join(root, 'apps/backend/node_modules', name));
const previousLoader = require.extensions['.ts'];
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(
  fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
      experimentalDecorators: true, emitDecoratorMetadata: true, esModuleInterop: true },
  },
).outputText, filename);

async function main() {
  const { AuthService } = require(path.join(root, 'apps/backend/src/modules/auth/auth.service.ts'));
  const { UsuariosService } = require(path.join(root, 'apps/backend/src/modules/usuarios/usuarios.service.ts'));
  const bcrypt = backendRequire('bcrypt');
  const password = 'SyntheticPassword42!';
  const user = { id: 'test-user', email: 'test@example.invalid', nome: 'Teste', perfil: 'PSICOLOGO', ativo: true,
    senha: await bcrypt.hash(password, 4) };
  let users = new Map([[user.id, user]]);
  let tokens = new Map();
  let signingFails = false;
  let transactions = 0;
  const refreshToken = {
    findUnique: async ({ where }) => {
      const token = tokens.get(where.token);
      if (!token) return null;
      return { ...token, usuario: token.usuarioId ? users.get(token.usuarioId) : null,
        responsavel: token.responsavel || null };
    },
    create: async ({ data }) => { tokens.set(data.token, { ...data }); return data; },
    deleteMany: async ({ where }) => {
      let count = 0;
      for (const [id, token] of tokens) {
        if (where.token && id !== where.token) continue;
        if (where.usuarioId && token.usuarioId !== where.usuarioId) continue;
        if (where.expiresAt && token.expiresAt <= where.expiresAt.gt) continue;
        if (where.OR && !where.OR.some(item => Object.entries(item).every(([k, v]) => token[k] === v))) continue;
        tokens.delete(id); count++;
      }
      return { count };
    },
  };
  const usuario = {
    findUnique: async ({ where }) => users.get(where.id) || null,
    update: async ({ where, data }) => { const row = { ...users.get(where.id), ...data }; users.set(where.id, row); return row; },
  };
  const prisma = { refreshToken, usuario, auditLog: { create: async () => ({}) } };
  let lock = Promise.resolve();
  prisma.$transaction = callback => {
    const run = lock.then(async () => {
      transactions++;
      const oldTokens = structuredClone(tokens), oldUsers = structuredClone(users);
      try { return await callback(prisma); }
      catch (error) { tokens = oldTokens; users = oldUsers; throw error; }
    });
    lock = run.catch(() => {});
    return run;
  };
  const auth = new AuthService(prisma, { signAsync: async () => {
    if (signingFails) throw new Error('Falha sintética de assinatura');
    return 'synthetic-access';
  } }, { get: (key, fallback) => fallback || 'synthetic-secret-not-used-for-real-login' });
  const seed = (id, extra = {}) => tokens.set(id, {
    token: id, usuarioId: user.id, expiresAt: new Date(Date.now() + 3600000), ...extra,
  });
  seed('rotation');
  const rotated = await auth.refreshTokens('rotation');
  assert.equal(rotated.accessToken, 'synthetic-access');
  assert(!tokens.has('rotation')); assert(tokens.has(rotated.refreshToken));
  await assert.rejects(auth.refreshTokens('rotation'), error => error.getStatus?.() === 401);

  seed('signing-failure'); signingFails = true;
  await assert.rejects(auth.refreshTokens('signing-failure'), /Falha sintética/);
  assert(tokens.has('signing-failure'), 'Falha de assinatura restaura token na transação simulada');
  signingFails = false;
  seed('expired', { expiresAt: new Date(0) });
  await assert.rejects(auth.refreshTokens('expired'), error => error.getStatus?.() === 401);
  seed('inactive'); users.set(user.id, { ...user, ativo: false });
  await assert.rejects(auth.refreshTokens('inactive'), error => error.getStatus?.() === 401);
  users.set(user.id, user);
  seed('parent-disabled', { usuarioId: null, responsavelId: 'parent', responsavel: {
    id: 'parent', email: 'parent@example.invalid', ativoPortal: false,
  } });
  await assert.rejects(auth.refreshTokens('parent-disabled'), error => error.getStatus?.() === 401);
  seed('parent-active', { usuarioId: null, responsavelId: 'parent', responsavel: {
    id: 'parent', email: 'parent@example.invalid', ativoPortal: true,
  } });
  const parentTokens = await auth.refreshTokens('parent-active');
  assert.equal(tokens.get(parentTokens.refreshToken).responsavelId, 'parent');
  seed('single-use');
  const concurrent = await Promise.allSettled([auth.refreshTokens('single-use'), auth.refreshTokens('single-use')]);
  assert.equal(concurrent.filter(result => result.status === 'fulfilled').length, 1);
  assert.equal(concurrent.filter(result => result.status === 'rejected').length, 1);
  // Modelo serializado: não substitui ensaio de concorrência em PostgreSQL.
  seed('foreign-logout', { usuarioId: 'another-user' });
  await auth.logout('foreign-logout', user.id);
  assert(tokens.has('foreign-logout'), 'Logout não apaga sessão de outra conta');

  const accounts = new UsuariosService(prisma);
  seed('password-session');
  const oldRounds = process.env.BCRYPT_ROUNDS; process.env.BCRYPT_ROUNDS = '4';
  try {
    await assert.rejects(accounts.changePassword(user.id, 'NewSynthetic42!', 'wrong', true),
      error => error.getStatus?.() === 401);
    assert(tokens.has('password-session'), 'Senha atual inválida não revoga sessão');
    await accounts.changePassword(user.id, 'NewSynthetic42!', password, true);
    assert(await bcrypt.compare('NewSynthetic42!', users.get(user.id).senha));
    assert(![...tokens.values()].some(token => token.usuarioId === user.id));
    assert(tokens.has('foreign-logout'), 'Troca de senha não revoga outra conta');
    seed('disabled-session'); await accounts.update(user.id, { ativo: false });
    assert(!tokens.has('disabled-session'));
    seed('removed-session'); await accounts.remove(user.id);
    assert(!tokens.has('removed-session'));
    assert(transactions >= 8);
  } finally {
    if (oldRounds === undefined) delete process.env.BCRYPT_ROUNDS;
    else process.env.BCRYPT_ROUNDS = oldRounds;
  }
  console.log('PASS lifecycle: rotação, rollback simulado, expiração, contas desativadas, uso único, logout por titular e revogação em troca de senha/desativação.');

  // Exercita o guard real de throttling em HTTP local, sem AuthService real.
  const { Test } = backendRequire('@nestjs/testing');
  const { ThrottlerModule } = backendRequire('@nestjs/throttler');
  const { AuthController } = require(path.join(root, 'apps/backend/src/modules/auth/auth.controller.ts'));
  const { JwtAuthGuard } = require(path.join(root, 'apps/backend/src/modules/auth/guards/jwt-auth.guard.ts'));
  const fakeAuth = { login: async () => ({ accessToken: 'fake', refreshToken: 'fake', usuario: {} }),
    loginResponsavel: async () => ({ accessToken: 'fake', refreshToken: 'fake', responsavel: {} }),
    refreshTokens: async () => ({ accessToken: 'fake', refreshToken: 'fake' }) };
  const module = await Test.createTestingModule({
    imports: [ThrottlerModule.forRoot([{ name: 'short', ttl: 1000, limit: 20 }, { name: 'medium', ttl: 10000, limit: 100 }])],
    controllers: [AuthController], providers: [{ provide: AuthService, useValue: fakeAuth }],
  }).overrideGuard(JwtAuthGuard).useValue({ canActivate: () => true }).compile();
  const app = module.createNestApplication();
  app.setGlobalPrefix('api'); app.set('trust proxy', 'loopback');
  try {
    await app.listen(0, '127.0.0.1');
    const url = await app.getUrl();
    const request = (route, ip) => fetch(url + '/api/auth/' + route, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip },
      body: JSON.stringify({ email: 'test@example.invalid', password: 'SyntheticPassword42!' }),
    });
    for (const route of ['login', 'login-responsavel']) {
      for (let attempt = 0; attempt < 5; attempt++) assert.equal((await request(route, '192.0.2.1')).status, 200);
      assert.equal((await request(route, '192.0.2.1')).status, 429);
      assert.equal((await request(route, '192.0.2.2')).status, 200, 'Proxy diferencia IPs de clientes');
    }
    for (let attempt = 0; attempt < 30; attempt++) assert.equal((await request('refresh', '192.0.2.3')).status, 200);
    assert.equal((await request('refresh', '192.0.2.3')).status, 429);
    console.log('PASS HTTP local: login/responsável bloqueados na sexta tentativa, refresh na 31ª; IPs distintos não compartilham limite. Sem banco e sem envio externo.');
  } finally { await app.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => {
  if (previousLoader) require.extensions['.ts'] = previousLoader;
  else delete require.extensions['.ts'];
});
