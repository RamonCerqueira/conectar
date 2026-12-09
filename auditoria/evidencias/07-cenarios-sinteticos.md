# Cenários sintéticos sem acesso ao banco

Prisma/API/Passport substituídos em memória; nenhuma escrita persistente ou mensagem externa. Transpilação não valida metadados Nest; resultados são de unidade, não E2E. Tentativas de carregar imports sem hook falharam antes da execução e não foram contadas como testes aprovados.

```javascript

const fs=require('fs'),Module=require('module'),ts=require('/root/conectar/apps/frontend/node_modules/typescript'),root='/root/conectar';
require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,experimentalDecorators:true,esModuleInterop:true}}).outputText,f);
function load(file,overrides={}){const full=root+'/'+file,m=new Module(full,module);m.filename=full;m.paths=Module._nodeModulePaths(require('path').dirname(full));const original=m.require.bind(m);m.require=n=>n in overrides?overrides[n]:original(n);m._compile(ts.transpileModule(fs.readFileSync(full,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,experimentalDecorators:true,emitDecoratorMetadata:false,esModuleInterop:true}}).outputText,full);return m.exports;}
const results=[];async function test(id,name,fn){try{const r=await fn();results.push({id,name,...r})}catch(e){results.push({id,name,status:'NAO_VALIDADO',error:e.message})}}
(async()=>{
const {JwtAuthGuard}=load('apps/backend/src/modules/auth/guards/jwt-auth.guard.ts');Object.getPrototypeOf(JwtAuthGuard.prototype).canActivate=async()=>true;const guard=new JwtAuthGuard({getAllAndOverride:()=>false},{});
for(const [id,method,path,role] of [['AU-01','PUT','/api/profissionais/prof-a','FINANCEIRO'],['AU-02','GET','/api/prontuarios/paciente/child-a','FINANCEIRO'],['AU-03','GET','/api/relatorios/financeiro','PSICOLOGO']])await test(id,'Permissão '+role+' '+method+' '+path,async()=>{try{await guard.canActivate({getHandler:()=>null,getClass:()=>null,switchToHttp:()=>({getRequest:()=>({method,path,body:{},user:{id:'u-a',perfil:role}})})});return {status:'FALHOU',expected:'403',actual:'guard autorizou'}}catch(e){return {status:e.getStatus?.()===403?'CONSISTENTE':'FALHOU',actual:e.getStatus?.()}}});
await test('AU-04','Profissional rejeita escrita aninhada de perfil',async()=>{let forwarded;const {ProfissionaisService}=load('apps/backend/src/modules/profissionais/profissionais.service.ts');const service=new ProfissionaisService({profissional:{update:async args=>{forwarded=args;return {id:'prof-a'}}}});service.findOne=async()=>({id:'prof-a'});await service.update('prof-a',{usuario:{update:{perfil:'ADMINISTRADOR'}}});return {status:forwarded.data.usuario?'FALHOU':'CONSISTENTE',expected:'rejeitar relação usuario',actual:'objeto relacional encaminhado ao Prisma (mock)'}});
await test('AU-05','Agenda rejeita término anterior ao início',async()=>{const {CreateAgendamentoDto}=load('apps/backend/src/modules/agenda/dto/create-agendamento.dto.ts');const {validate}=require(root+'/apps/backend/node_modules/class-validator');const dto=Object.assign(new CreateAgendamentoDto(),{pacienteId:'child-a',profissionalId:'prof-a',data:'2026-11-17T18:00:00.000Z',dataFim:'2026-11-17T17:00:00.000Z'});const errors=await validate(dto);return {status:errors.length?'CONSISTENTE':'FALHOU',actual:errors.length+' erros de validação',expected:'erro de intervalo inválido'}});
await test('AU-06','Meta não deixa histórico após falha na atualização',async()=>{let history=0;const {PlanoTerapeuticoService}=load('apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts');const svc=new PlanoTerapeuticoService({historicoProgresso:{create:async()=>{history++}},metaTerapeutica:{update:async()=>{throw Error('falha simulada')}}});try{await svc.updateMeta('meta-a',55,'teste')}catch{}return {status:history?'FALHOU':'CONSISTENTE',actual:history+' escrita de histórico antes da falha',expected:'zero escritas persistentes'}});
await test('AU-07','Atualização de paciente persiste responsáveis',async()=>{let sent;const {PacientesService}=load('apps/backend/src/modules/pacientes/pacientes.service.ts');const svc=new PacientesService({paciente:{update:async args=>{sent=args;return {id:'child-a'}}}});svc.findOne=async()=>({id:'child-a'});await svc.update('child-a',{responsaveis:[{nome:'Responsável sintético',grauParent:'MAE'}]});return {status:sent.data.responsaveis?'CONSISTENTE':'FALHOU',actual:'responsaveis presente no update: '+!!sent.data.responsaveis,expected:'persistência ou rejeição explícita'}});
await test('AU-08','Sincronização offline evita envio simultâneo duplicado',async()=>{let stored=JSON.stringify([{id:'draft-a',pacienteId:'child-a',data:'2026-11-17',pacienteNome:'Teste'}]),sent=0;global.window={};global.localStorage={getItem:()=>stored,setItem:(k,v)=>{stored=v}};const api={post:async()=>{sent++;await new Promise(r=>setTimeout(r,5));return {data:{}}}};const {syncOfflineProntuarios}=load('apps/frontend/src/lib/offline-sync.ts',{'./api':{api},sonner:{toast:{info(){},success(){},warning(){}}}});await Promise.all([syncOfflineProntuarios(),syncOfflineProntuarios()]);return {status:sent===1?'CONSISTENTE':'FALHOU',actual:sent+' envios para 1 rascunho',expected:'1 envio'}});
console.log(JSON.stringify(results,null,2));})();

```

```json
[
  {
    "id": "AU-01",
    "name": "Permissão FINANCEIRO PUT /api/profissionais/prof-a",
    "status": "FALHOU",
    "expected": "403",
    "actual": "guard autorizou"
  },
  {
    "id": "AU-02",
    "name": "Permissão FINANCEIRO GET /api/prontuarios/paciente/child-a",
    "status": "FALHOU",
    "expected": "403",
    "actual": "guard autorizou"
  },
  {
    "id": "AU-03",
    "name": "Permissão PSICOLOGO GET /api/relatorios/financeiro",
    "status": "FALHOU",
    "expected": "403",
    "actual": "guard autorizou"
  },
  {
    "id": "AU-04",
    "name": "Profissional rejeita escrita aninhada de perfil",
    "status": "FALHOU",
    "expected": "rejeitar relação usuario",
    "actual": "objeto relacional encaminhado ao Prisma (mock)"
  },
  {
    "id": "AU-05",
    "name": "Agenda rejeita término anterior ao início",
    "status": "FALHOU",
    "actual": "0 erros de validação",
    "expected": "erro de intervalo inválido"
  },
  {
    "id": "AU-06",
    "name": "Meta não deixa histórico após falha na atualização",
    "status": "FALHOU",
    "actual": "1 escrita de histórico antes da falha",
    "expected": "zero escritas persistentes"
  },
  {
    "id": "AU-07",
    "name": "Atualização de paciente persiste responsáveis",
    "status": "FALHOU",
    "actual": "responsaveis presente no update: false",
    "expected": "persistência ou rejeição explícita"
  },
  {
    "id": "AU-08",
    "name": "Sincronização offline evita envio simultâneo duplicado",
    "status": "FALHOU",
    "actual": "2 envios para 1 rascunho",
    "expected": "1 envio"
  }
]

```

