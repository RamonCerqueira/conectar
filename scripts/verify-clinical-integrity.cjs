const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.PROJECT_ROOT || path.resolve(__dirname, '..');
const ts = require(path.join(root, 'apps/frontend/node_modules/typescript'));
const previousLoader = require.extensions['.ts'];
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
    experimentalDecorators: true, emitDecoratorMetadata: true, esModuleInterop: true },
}).outputText, filename);

async function main() {
  const { ValidationPipe } = require(path.join(root, 'apps/backend/node_modules/@nestjs/common'));
  const { PlanoTerapeuticoService } = require(path.join(root, 'apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts'));
  const { UpdateMetaProgressoDto } = require(path.join(root, 'apps/backend/src/modules/plano-terapeutico/dto/update-meta-progresso.dto.ts'));
  const pipe = new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true,
    transform: true, transformOptions: { enableImplicitConversion: true } });
  let state = { meta: { id: 'synthetic-meta', progresso: 10, status: 'EM_ANDAMENTO' }, history: [] };
  let failure;
  let transactions = 0;
  const tx = {
    historicoProgresso: { create: async ({ data }) => {
      if (failure === 'history') throw new Error('Falha sintética no histórico');
      state.history.push(data); return data;
    } },
    metaTerapeutica: { update: async ({ data }) => {
      if (failure === 'meta') throw new Error('Falha sintética na meta');
      state.meta = { ...state.meta, ...data };
      return { ...state.meta, historicoProgresso: [...state.history].reverse() };
    } },
  };
  const prisma = { $transaction: async callback => {
    transactions++; const before = structuredClone(state);
    try { return await callback(tx); }
    catch (error) { state = before; throw error; }
  } };
  const service = new PlanoTerapeuticoService(prisma);
  const invoke = async body => {
    const dto = await pipe.transform(body, { type: 'body', metatype: UpdateMetaProgressoDto });
    return service.updateMeta('synthetic-meta', dto.progresso, dto.nota);
  };
  for (const value of [-1, 101, 5.5, '50', '', undefined, null, true, {}, NaN, Infinity]) {
    await assert.rejects(invoke({ progresso: value }), error => error.getStatus?.() === 400);
  }
  for (const body of [{ progresso: 40, usuario: { update: { perfil: 'ADMINISTRADOR' } } },
    { progresso: 40, nota: {} }, { progresso: 40, nota: 'x'.repeat(4001) }, { progresso: 40, nota: null }]) {
    await assert.rejects(invoke(body), error => error.getStatus?.() === 400);
  }
  assert.equal(transactions, 0, 'Entrada inválida não inicia persistência');
  const progress = await invoke({ progresso: 55, nota: 'Nota sintética de progresso' });
  assert.equal(progress.progresso, 55); assert.equal(progress.historicoProgresso[0].progresso, 55);
  assert.equal(progress.historicoProgresso[0].nota, 'Nota sintética de progresso');
  const completed = await invoke({ progresso: 100 });
  assert.equal(completed.status, 'CONCLUIDO');
  const beforeFailure = structuredClone(state);
  for (const operation of ['history', 'meta']) {
    failure = operation;
    await assert.rejects(invoke({ progresso: 75, nota: 'Falha sintética' }), /Falha sintética/);
    assert.deepEqual(state, beforeFailure, 'Histórico e meta mantidos após rollback simulado');
  }
  failure = undefined;
  await assert.rejects(service.updateMeta('synthetic-meta', -1), error => error.getStatus?.() === 400);
  console.log('PASS PTS: DTO real rejeita progresso/nota/campos inválidos; atualização e histórico na mesma transação; rollback simulado em ambas as etapas. Sem banco real.');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => {
  if (previousLoader) require.extensions['.ts'] = previousLoader;
  else delete require.extensions['.ts'];
});
