# 09 — Problemas e inconsistências

Snapshot anterior às correções autorizadas. Fatos estáticos e testes de unidade são identificados; não são exploração em produção. Segredos não são reproduzidos.

## A01 — Escrita relacional permite caminho de elevação de privilégio

| Campo | Detalhe |
|---|---|
| id | A01 |
| title | Escrita relacional permite caminho de elevação de privilégio |
| module | Profissionais |
| functionality | Escrita relacional permite caminho de elevação de privilégio |
| file | apps/backend/src/modules/profissionais/profissionais.service.ts |
| line | 156 |
| description | update repassa profData sem allowlist ao Prisma; usuario.update.perfil é encaminhado no teste AU-04, e AU-01 mostra que FINANCEIRO passa no guard. |
| evidence | apps/backend/src/modules/profissionais/profissionais.service.ts:156; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: update repassa profData sem allowlist ao Prisma; usuario.update.perfil é encaminhado no teste AU-04, e AU-01 mostra que FINANCEIRO passa no guard. |
| consequence | Usuário interno pode tentar modificar a conta relacionada e obter privilégios administrativos. Exploração em banco real não executada. |
| severity | CRITICO |
| recommended_fix | Restringir mutações a administração e aplicar DTO/allowlist sem relações aninhadas. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | AU-01/AU-04 devem rejeitar e regressão deve preservar cadastro válido. |

## A02 — Permissões clínicas e financeiras incompletas no servidor

| Campo | Detalhe |
|---|---|
| id | A02 |
| title | Permissões clínicas e financeiras incompletas no servidor |
| module | Autorização |
| functionality | Permissões clínicas e financeiras incompletas no servidor |
| file | apps/backend/src/modules/auth/guards/jwt-auth.guard.ts |
| line | 39 |
| description | Guard retorna true para módulos sem regra específica; AU-02 e AU-03 autorizam perfis incompatíveis com o menu. PerfisGuard não está instalado globalmente. |
| evidence | apps/backend/src/modules/auth/guards/jwt-auth.guard.ts:39; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Guard retorna true para módulos sem regra específica; AU-02 e AU-03 autorizam perfis incompatíveis com o menu. PerfisGuard não está instalado globalmente. |
| consequence | Exposição clínica/RH/financeira entre papéis internos; esconder menu não restringe API. |
| severity | ALTO |
| recommended_fix | Matriz explícita por recurso e ação, incluindo dashboard/relatorios/audit e escopo profissional. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Matriz automatizada de todos os perfis/rotas, com negação por padrão. |

## A03 — Conteúdo persistido interpolado em HTML de impressão

| Campo | Detalhe |
|---|---|
| id | A03 |
| title | Conteúdo persistido interpolado em HTML de impressão |
| module | Contratos |
| functionality | Conteúdo persistido interpolado em HTML de impressão |
| file | apps/frontend/src/components/pages/contratos-page.tsx |
| line | 121 |
| description | Título e conteúdo de modelo entram diretamente em template HTML e document.write, fora do escape React. |
| evidence | apps/frontend/src/components/pages/contratos-page.tsx:121; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Título e conteúdo de modelo entram diretamente em template HTML e document.write, fora do escape React. |
| consequence | XSS armazenado potencial ao abrir impressão de modelo manipulado; execução em navegador não realizada. |
| severity | CRITICO |
| recommended_fix | Construir DOM com textContent ou escape contextual; remover dependência de script inline. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Conteúdo com caracteres HTML deve ser exibido como texto e nunca executado. |

## A04 — Credenciais de exemplo com valores plausíveis versionadas

| Campo | Detalhe |
|---|---|
| id | A04 |
| title | Credenciais de exemplo com valores plausíveis versionadas |
| module | Segredos |
| functionality | Credenciais de exemplo com valores plausíveis versionadas |
| file | .env.example |
| line | 11 |
| description | Arquivo de exemplo contém senha e URL de banco preenchidas; documentação também fixa senha. Validade atual não foi testada. |
| evidence | .env.example:11; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Arquivo de exemplo contém senha e URL de banco preenchidas; documentação também fixa senha. Validade atual não foi testada. |
| consequence | Potencial reutilização/exposição de segredo; não publicar os valores no relatório. |
| severity | ALTO |
| recommended_fix | Rotacionar os valores se reais e substituir exemplos por placeholders; revisar histórico. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Scanner de segredos e revisão do histórico sem reimprimir credenciais. |

## A05 — Diretório de autenticação WhatsApp rastreado no Git

| Campo | Detalhe |
|---|---|
| id | A05 |
| title | Diretório de autenticação WhatsApp rastreado no Git |
| module | Sessões WhatsApp |
| functionality | Diretório de autenticação WhatsApp rastreado no Git |
| file | .gitignore |
| line | 1 |
| description | git ls-files apps/whatsapp-service/.wwebjs_auth retornou 217 arquivos; falta regra de exclusão específica. |
| evidence | .gitignore:1; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: git ls-files apps/whatsapp-service/.wwebjs_auth retornou 217 arquivos; falta regra de exclusão específica. |
| consequence | Material de sessão/cache de navegador pode chegar ao repositório; validade da sessão não testada. |
| severity | ALTO |
| recommended_fix | Excluir dados de sessão do versionamento em alteração separada e reavaliar sessão/histórico. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | git ls-files não deve listar artefatos de autenticação; backup local seguro antes de limpeza. |

## A06 — Login sem limitador de tentativas aplicado

| Campo | Detalhe |
|---|---|
| id | A06 |
| title | Login sem limitador de tentativas aplicado |
| module | Auth |
| functionality | Login sem limitador de tentativas aplicado |
| file | apps/backend/src/modules/auth/auth.controller.ts |
| line | 26 |
| description | ThrottlerModule existe, mas guard só aparece na triagem pública; login/login-responsavel não aplicam limitação. |
| evidence | apps/backend/src/modules/auth/auth.controller.ts:26; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: ThrottlerModule existe, mas guard só aparece na triagem pública; login/login-responsavel não aplicam limitação. |
| consequence | Adivinhação de credenciais e carga de bcrypt sem limitação de aplicação. |
| severity | ALTO |
| recommended_fix | Limitação por IP/identificador e política de tentativas; proteção de refresh. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Sequência controlada em ambiente isolado deve produzir 429 sem bloquear usuários legítimos. |

## A07 — Bodies any e tipos literais não constituem DTO validado

| Campo | Detalhe |
|---|---|
| id | A07 |
| title | Bodies any e tipos literais não constituem DTO validado |
| module | Validação |
| functionality | Bodies any e tipos literais não constituem DTO validado |
| file | apps/backend/src/modules/profissionais/profissionais.controller.ts |
| line | 17 |
| description | Há muitos handlers @Body any/interfaces; ValidationPipe global não valida seus campos como DTO de classe. |
| evidence | apps/backend/src/modules/profissionais/profissionais.controller.ts:17; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Há muitos handlers @Body any/interfaces; ValidationPipe global não valida seus campos como DTO de classe. |
| consequence | Mass assignment, valores inválidos, erros 500 e relações alteráveis indevidamente. |
| severity | ALTO |
| recommended_fix | DTOs de criação/atualização com campos permitidos e validação semântica. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Campos desconhecidos/nested writes devem dar 400 antes de Prisma. |

## A08 — Uploads de contratos/fotos/ponto ignoram STORAGE_PATH

| Campo | Detalhe |
|---|---|
| id | A08 |
| title | Uploads de contratos/fotos/ponto ignoram STORAGE_PATH |
| module | Storage |
| functionality | Uploads de contratos/fotos/ponto ignoram STORAGE_PATH |
| file | apps/backend/src/modules/contratos/contratos.controller.ts |
| line | 20 |
| description | Usam cwd/storage, mas download privado resolve STORAGE_PATH; PM2 cwd é apps/backend e env aponta /root/conectar/storage. |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:20; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Usam cwd/storage, mas download privado resolve STORAGE_PATH; PM2 cwd é apps/backend e env aponta /root/conectar/storage. |
| consequence | Novos arquivos podem ser gravados em uma raiz diferente da lida; download quebra. |
| severity | ALTO |
| recommended_fix | Centralizar resolução do armazenamento para todos os uploads e migrar arquivos existentes com conferência. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Upload/download real em storage temporário com mesmo contrato de URL. |

## A09 — Upload genérico sem validação de tipo e compensação

| Campo | Detalhe |
|---|---|
| id | A09 |
| title | Upload genérico sem validação de tipo e compensação |
| module | Uploads |
| functionality | Upload genérico sem validação de tipo e compensação |
| file | apps/backend/src/modules/arquivos/arquivos.controller.ts |
| line | 53 |
| description | Somente tamanho é limitado no upload genérico; arquivo físico é salvo antes do insert e delete apaga só registro. |
| evidence | apps/backend/src/modules/arquivos/arquivos.controller.ts:53; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Somente tamanho é limitado no upload genérico; arquivo físico é salvo antes do insert e delete apaga só registro. |
| consequence | Arquivos incompatíveis, órfãos e crescimento de disco; MIME informado não é inspeção do conteúdo. |
| severity | MEDIO |
| recommended_fix | Allowlist de tipos, inspeção e remoção compensatória; política de retenção. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Falha de insert não pode deixar arquivo solto; exclusão deve respeitar retenção e acesso. |

## A10 — Recorrência não verifica cada ocorrência nem é atômica

| Campo | Detalhe |
|---|---|
| id | A10 |
| title | Recorrência não verifica cada ocorrência nem é atômica |
| module | Agenda |
| functionality | Recorrência não verifica cada ocorrência nem é atômica |
| file | apps/backend/src/modules/agenda/agenda.service.ts |
| line | 281 |
| description | create checa conflito da primeira semana; criarRecorrente grava em loop sem transação. |
| evidence | apps/backend/src/modules/agenda/agenda.service.ts:281; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: create checa conflito da primeira semana; criarRecorrente grava em loop sem transação. |
| consequence | Conflitos futuros e série parcialmente criada se uma ocorrência falhar. |
| severity | ALTO |
| recommended_fix | Validar série inteira dentro de transação com controle de concorrência. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Conflito apenas na segunda semana deve abortar a série inteira. |

## A11 — Remarcação pode dispensar checagem de conflitos

| Campo | Detalhe |
|---|---|
| id | A11 |
| title | Remarcação pode dispensar checagem de conflitos |
| module | Agenda |
| functionality | Remarcação pode dispensar checagem de conflitos |
| file | apps/backend/src/modules/agenda/agenda.service.ts |
| line | 100 |
| description | update só checa se vierem data/dataFim e IDs de sala/profissional no mesmo payload; DTO é parcial. AU-05 aceita fim anterior. |
| evidence | apps/backend/src/modules/agenda/agenda.service.ts:100; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: update só checa se vierem data/dataFim e IDs de sala/profissional no mesmo payload; DTO é parcial. AU-05 aceita fim anterior. |
| consequence | Sobreposição e intervalos negativos/inconsistentes. |
| severity | ALTO |
| recommended_fix | Montar estado final mesclado, validar datas e checar todos os recursos. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Remarcar só datas/ID e fim<=início deve ser validado; testes concorrentes isolados. |

## A12 — Status, frequência, cobrança e sala sem transação

| Campo | Detalhe |
|---|---|
| id | A12 |
| title | Status, frequência, cobrança e sala sem transação |
| module | Agenda/Financeiro |
| functionality | Status, frequência, cobrança e sala sem transação |
| file | apps/backend/src/modules/agenda/agenda.service.ts |
| line | 121 |
| description | updateStatus faz várias gravações sequenciais e deduplica cobrança por texto em observacoes. Checkout pago também é fluxo de duas requisições. |
| evidence | apps/backend/src/modules/agenda/agenda.service.ts:121; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: updateStatus faz várias gravações sequenciais e deduplica cobrança por texto em observacoes. Checkout pago também é fluxo de duas requisições. |
| consequence | Estados parcialmente atualizados e cobrança duplicada em retries/corridas; texto não é chave única. |
| severity | ALTO |
| recommended_fix | Operação de domínio atômica e chave única de faturamento por consulta; transições explícitas. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Falhas em cada etapa/repetição/concorrência devem preservar estado e uma cobrança. |

## A13 — Assinatura e parcelas vulneráveis a repetição e falha parcial

| Campo | Detalhe |
|---|---|
| id | A13 |
| title | Assinatura e parcelas vulneráveis a repetição e falha parcial |
| module | Contratos |
| functionality | Assinatura e parcelas vulneráveis a repetição e falha parcial |
| file | apps/backend/src/modules/contratos/contratos.service.ts |
| line | 75 |
| description | Contrato é marcado assinado antes do loop de lançamentos; gerouFinanceiro é lido antes e atualizado depois sem bloqueio/transação. |
| evidence | apps/backend/src/modules/contratos/contratos.service.ts:75; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Contrato é marcado assinado antes do loop de lançamentos; gerouFinanceiro é lido antes e atualizado depois sem bloqueio/transação. |
| consequence | Duplicação ou criação parcial de parcelas e assinatura sem financeiro correspondente. |
| severity | ALTO |
| recommended_fix | Transação, idempotência e identificação única contrato/parcela. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Duas assinaturas simultâneas e falha na parcela intermediária não podem duplicar nem deixar parcial. |

## A14 — Histórico e progresso de meta não são atômicos

| Campo | Detalhe |
|---|---|
| id | A14 |
| title | Histórico e progresso de meta não são atômicos |
| module | PTS |
| functionality | Histórico e progresso de meta não são atômicos |
| file | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts |
| line | 8 |
| description | AU-06 demonstra histórico criado antes de falha no update; progresso não tem limite de 0 a 100 no servidor. |
| evidence | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:8; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: AU-06 demonstra histórico criado antes de falha no update; progresso não tem limite de 0 a 100 no servidor. |
| consequence | Linha histórica divergente e progresso inválido. |
| severity | ALTO |
| recommended_fix | DTO com intervalo e transação para histórico+meta. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | AU-06 e limites -1/101/inválido devem passar com rollback integral. |

## A15 — Rascunhos clínicos locais sem separação por usuário

| Campo | Detalhe |
|---|---|
| id | A15 |
| title | Rascunhos clínicos locais sem separação por usuário |
| module | Offline |
| functionality | Rascunhos clínicos locais sem separação por usuário |
| file | apps/frontend/src/lib/offline-sync.ts |
| line | 21 |
| description | Chave global offline_prontuarios não armazena ID do autor; logout não elimina/isola a fila. |
| evidence | apps/frontend/src/lib/offline-sync.ts:21; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Chave global offline_prontuarios não armazena ID do autor; logout não elimina/isola a fila. |
| consequence | Outro profissional no mesmo navegador pode sincronizar evolução alheia sob a própria autoria. |
| severity | ALTO |
| recommended_fix | Fila vinculada à identidade autenticada e política de proteção/expiração do conteúdo local. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Trocar conta não pode ler/enviar a fila anterior; origem de autoria deve ser preservada. |

## A16 — Sincronização pode duplicar envios e perder rascunhos novos

| Campo | Detalhe |
|---|---|
| id | A16 |
| title | Sincronização pode duplicar envios e perder rascunhos novos |
| module | Offline |
| functionality | Sincronização pode duplicar envios e perder rascunhos novos |
| file | apps/frontend/src/lib/offline-sync.ts |
| line | 35 |
| description | AU-08 envia duas vezes o mesmo rascunho em chamadas simultâneas; snapshot final sobrescreve a fila. Não há idempotency key backend. |
| evidence | apps/frontend/src/lib/offline-sync.ts:35; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: AU-08 envia duas vezes o mesmo rascunho em chamadas simultâneas; snapshot final sobrescreve a fila. Não há idempotency key backend. |
| consequence | Duplicação de prontuários e potencial perda de conteúdo incluído durante envio. |
| severity | ALTO |
| recommended_fix | Mutex local, merge por ID e idempotência no backend. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Concorrência, múltiplas abas, perda de resposta e inserção durante sync. |

## A17 — Listagens e seletores limitados à primeira página

| Campo | Detalhe |
|---|---|
| id | A17 |
| title | Listagens e seletores limitados à primeira página |
| module | Pacientes/UI |
| functionality | Listagens e seletores limitados à primeira página |
| file | apps/frontend/src/components/pages/pacientes-page.tsx |
| line | 32 |
| description | Backend usa limit=20; várias telas carregam /pacientes e filtram apenas o array recebido, sem paginação/meta. |
| evidence | apps/frontend/src/components/pages/pacientes-page.tsx:32; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Backend usa limit=20; várias telas carregam /pacientes e filtram apenas o array recebido, sem paginação/meta. |
| consequence | Pacientes após a posição 20 não aparecem em busca, agenda e seletores. |
| severity | ALTO |
| recommended_fix | Busca/paginação servidor compartilhadas por telas e modais. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Fixture com mais de 20 pacientes; localizar e selecionar o último por nome/documento. |

## A18 — Atualização descarta responsáveis e diagnósticos recebidos

| Campo | Detalhe |
|---|---|
| id | A18 |
| title | Atualização descarta responsáveis e diagnósticos recebidos |
| module | Pacientes |
| functionality | Atualização descarta responsáveis e diagnósticos recebidos |
| file | apps/backend/src/modules/pacientes/pacientes.service.ts |
| line | 129 |
| description | update extrai responsaveis/diagnosticos e não os utiliza; AU-07 confirma ausência no payload Prisma. |
| evidence | apps/backend/src/modules/pacientes/pacientes.service.ts:129; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: update extrai responsaveis/diagnosticos e não os utiliza; AU-07 confirma ausência no payload Prisma. |
| consequence | 200 pode ser devolvido sem persistir campos aceitos pelo DTO. |
| severity | MEDIO |
| recommended_fix | Contrato explícito para update aninhado atômico ou rejeição clara. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Enviar, reler e comparar responsáveis/diagnósticos; testar remoção/alteração. |

## A19 — Senha padrão compartilhada e perfil fixado em PSICOLOGO

| Campo | Detalhe |
|---|---|
| id | A19 |
| title | Senha padrão compartilhada e perfil fixado em PSICOLOGO |
| module | Profissionais |
| functionality | Senha padrão compartilhada e perfil fixado em PSICOLOGO |
| file | apps/backend/src/modules/profissionais/profissionais.service.ts |
| line | 100 |
| description | create usa fallback de senha conhecida e grava perfil PSICOLOGO independente da especialidade enviada. |
| evidence | apps/backend/src/modules/profissionais/profissionais.service.ts:100; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: create usa fallback de senha conhecida e grava perfil PSICOLOGO independente da especialidade enviada. |
| consequence | Contas previsíveis e autorização/navegação incompatíveis com o profissional. |
| severity | ALTO |
| recommended_fix | Exigir senha válida ou convite seguro; mapear tipo/perfil explicitamente. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Sem senha não deve gerar credencial compartilhada; testar todas as especialidades. |

## A20 — Apuração de caixa soma pagamentos sem separar natureza/operador

| Campo | Detalhe |
|---|---|
| id | A20 |
| title | Apuração de caixa soma pagamentos sem separar natureza/operador |
| module | Caixa |
| functionality | Apuração de caixa soma pagamentos sem separar natureza/operador |
| file | apps/backend/src/modules/financeiro/financeiro.service.ts |
| line | 74 |
| description | Busca todos os lançamentos pagos após abertoEm; não filtra operador/caixa/tipo, e soma despesas positivamente. saldoInicial não integra expectedDinh. |
| evidence | apps/backend/src/modules/financeiro/financeiro.service.ts:74; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Busca todos os lançamentos pagos após abertoEm; não filtra operador/caixa/tipo, e soma despesas positivamente. saldoInicial não integra expectedDinh. |
| consequence | Conferência e diferença podem estar erradas, especialmente com mais de um caixa. |
| severity | ALTO |
| recommended_fix | Definir titularidade dos movimentos e cálculo líquido com saldo inicial. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Cenário isolado com duas receitas, uma despesa, saldo inicial e dois operadores. |

## A21 — Repasse e vale-transporte sem idempotência e cálculo autoritativo

| Campo | Detalhe |
|---|---|
| id | A21 |
| title | Repasse e vale-transporte sem idempotência e cálculo autoritativo |
| module | Repasses/VT |
| functionality | Repasse e vale-transporte sem idempotência e cálculo autoritativo |
| file | apps/backend/src/modules/financeiro/financeiro.service.ts |
| line | 275 |
| description | lancarRepasse usa nome/valor do body e ignora profId para vínculo; VT grava em loop sem chave única. |
| evidence | apps/backend/src/modules/financeiro/financeiro.service.ts:275; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: lancarRepasse usa nome/valor do body e ignora profId para vínculo; VT grava em loop sem chave única. |
| consequence | Repetir clique gera despesas extras; repasse pode divergir de atendimentos/contrato. |
| severity | ALTO |
| recommended_fix | Calcular no servidor, vincular profissional/mês, validar valor e persistir com chave única. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Duplo envio deve resultar no mesmo lançamento e valores independentes do body manipulado. |

## A22 — Ponto sem unicidade usuário/dia e com corrida findFirst/create

| Campo | Detalhe |
|---|---|
| id | A22 |
| title | Ponto sem unicidade usuário/dia e com corrida findFirst/create |
| module | Ponto |
| functionality | Ponto sem unicidade usuário/dia e com corrida findFirst/create |
| file | apps/backend/src/modules/ponto/ponto.service.ts |
| line | 34 |
| description | Modelo tem índices separados, sem unique(usuarioId,data); baterPonto lê antes de criar. |
| evidence | apps/backend/src/modules/ponto/ponto.service.ts:34; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Modelo tem índices separados, sem unique(usuarioId,data); baterPonto lê antes de criar. |
| consequence | Duas entradas no mesmo dia em chamadas concorrentes. |
| severity | ALTO |
| recommended_fix | Unicidade no schema, transação/condição de estado e regras de marcação. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Dois registros simultâneos geram somente uma entrada válida. |

## A23 — Dia clínico/financeiro depende do fuso UTC da VPS

| Campo | Detalhe |
|---|---|
| id | A23 |
| title | Dia clínico/financeiro depende do fuso UTC da VPS |
| module | Datas |
| functionality | Dia clínico/financeiro depende do fuso UTC da VPS |
| file | apps/backend/src/modules/ponto/ponto.service.ts |
| line | 12 |
| description | Banco/VPS usam UTC; código usa setHours/startOfDay/toLocaleDateString sem zona em diversos módulos. |
| evidence | apps/backend/src/modules/ponto/ponto.service.ts:12; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Banco/VPS usam UTC; código usa setHours/startOfDay/toLocaleDateString sem zona em diversos módulos. |
| consequence | Entre 21h e meia-noite em São Paulo, dia/mês pode diferir do esperado. |
| severity | ALTO |
| recommended_fix | Normalizar calendário de negócio America/Sao_Paulo e persistir instantes UTC. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Testes de fronteira 23:30-03:00, virada de mês e períodos inclusivos. |

## A24 — Laudos têm CRUD mas não fluxo de emissão completo na interface

| Campo | Detalhe |
|---|---|
| id | A24 |
| title | Laudos têm CRUD mas não fluxo de emissão completo na interface |
| module | Laudos |
| functionality | Laudos têm CRUD mas não fluxo de emissão completo na interface |
| file | apps/backend/src/modules/laudos/laudos.controller.ts |
| line | 7 |
| description | Não há rota /laudos Next nem gerador PDF/assinatura/publicação nesse service; portal carrega arquivos/exercícios, não laudos. |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:7; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Não há rota /laudos Next nem gerador PDF/assinatura/publicação nesse service; portal carrega arquivos/exercícios, não laudos. |
| consequence | Documento necessário sem caminho completo criação→revisão→publicação→família. |
| severity | ALTO |
| recommended_fix | Implementar fluxo com modelo, revisão, PDF privado e publicação autorizada. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | E2E da redação ao download somente quando publicado. |

## A25 — M-CHAT/SNAP-IV sem questionários/escores configuráveis

| Campo | Detalhe |
|---|---|
| id | A25 |
| title | M-CHAT/SNAP-IV sem questionários/escores configuráveis |
| module | Avaliações |
| functionality | M-CHAT/SNAP-IV sem questionários/escores configuráveis |
| file | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx |
| line | 45 |
| description | UI apresenta M-CHAT na seleção, mas salva duas perguntas textuais; SNAP-IV/escore não aparecem no fluxo. |
| evidence | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:45; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: UI apresenta M-CHAT na seleção, mas salva duas perguntas textuais; SNAP-IV/escore não aparecem no fluxo. |
| consequence | Protocolo anunciado não corresponde ao instrumento clínico; sem avaliação da validade clínica nesta auditoria. |
| severity | ALTO |
| recommended_fix | Protocolos versionados e escore revisado por profissional qualificado. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Casos de referência aprovados pela equipe clínica, sem inferência diagnóstica automática. |

## A26 — Exportação disponível é CSV agregado, não XLSX/PDF timbrado

| Campo | Detalhe |
|---|---|
| id | A26 |
| title | Exportação disponível é CSV agregado, não XLSX/PDF timbrado |
| module | Relatórios |
| functionality | Exportação disponível é CSV agregado, não XLSX/PDF timbrado |
| file | apps/frontend/src/components/pages/relatorios-page.tsx |
| line | 64 |
| description | UI usa Blob text/csv; APIs retornam apenas agregados. Requisito do roadmap XLSX/PDF permanece. |
| evidence | apps/frontend/src/components/pages/relatorios-page.tsx:64; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: UI usa Blob text/csv; APIs retornam apenas agregados. Requisito do roadmap XLSX/PDF permanece. |
| consequence | Entrega gerencial/documental incompleta; datas/filtros não implementados na tela. |
| severity | MEDIO |
| recommended_fix | Definir formatos reais e parâmetros de período; implementar exportação verificável. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Abrir artefatos com leitor real e conferir valores/filtros com dataset isolado. |

## A27 — Referências lógicas sem FK e índices insuficientes

| Campo | Detalhe |
|---|---|
| id | A27 |
| title | Referências lógicas sem FK e índices insuficientes |
| module | Integridade |
| functionality | Referências lógicas sem FK e índices insuficientes |
| file | apps/backend/prisma/schema.prisma |
| line | 650 |
| description | Lancamento.contratoId e ConsentimentoLGPD.pacienteId não têm relação Prisma/FK; várias FKs não possuem índice próprio. Contagem atual de órfãos foi zero. |
| evidence | apps/backend/prisma/schema.prisma:650; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Lancamento.contratoId e ConsentimentoLGPD.pacienteId não têm relação Prisma/FK; várias FKs não possuem índice próprio. Contagem atual de órfãos foi zero. |
| consequence | Possibilidade futura de órfãos e consultas degradadas com volume. |
| severity | MEDIO |
| recommended_fix | Adicionar relações/índices após plano de dados/migração revisado. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Repetir inspeção schema, órfãos e EXPLAIN com volume representativo. |

## A28 — N+1 e leituras sem paginação em módulos grandes

| Campo | Detalhe |
|---|---|
| id | A28 |
| title | N+1 e leituras sem paginação em módulos grandes |
| module | Performance |
| functionality | N+1 e leituras sem paginação em módulos grandes |
| file | apps/backend/src/modules/salas/salas.service.ts |
| line | 32 |
| description | Salas faz uma consulta por sala; financeiro DRE consulta mês a mês; relatórios carregam arrays completos para somar em JS. |
| evidence | apps/backend/src/modules/salas/salas.service.ts:32; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Salas faz uma consulta por sala; financeiro DRE consulta mês a mês; relatórios carregam arrays completos para somar em JS. |
| consequence | Latência e memória crescem com o histórico; não foi executado teste de carga. |
| severity | MEDIO |
| recommended_fix | Agrupar queries/agregações e paginar listas; medir planos/latência antes de índices. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Benchmark com dados sintéticos e p50/p95, sem carga em produção. |

## A29 — Histórico retorna primeiras 100 mensagens sem cursor

| Campo | Detalhe |
|---|---|
| id | A29 |
| title | Histórico retorna primeiras 100 mensagens sem cursor |
| module | Chat |
| functionality | Histórico retorna primeiras 100 mensagens sem cursor |
| file | apps/backend/src/modules/chat/chat.service.ts |
| line | 106 |
| description | Ordenação crescente seguida de take 100 não busca as mensagens mais recentes. GET também marca mensagens como lidas. |
| evidence | apps/backend/src/modules/chat/chat.service.ts:106; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Ordenação crescente seguida de take 100 não busca as mensagens mais recentes. GET também marca mensagens como lidas. |
| consequence | Conversas longas deixam de mostrar conteúdo novo; GET não é somente leitura. |
| severity | MEDIO |
| recommended_fix | Cursor por data/ID e ação explícita para confirmação de leitura. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Conversa com 150 mensagens deve abrir últimas e permitir paginação. |

## A30 — Advisories em versões do lockfile, inclusive Next/Multer

| Campo | Detalhe |
|---|---|
| id | A30 |
| title | Advisories em versões do lockfile, inclusive Next/Multer |
| module | Dependências |
| functionality | Advisories em versões do lockfile, inclusive Next/Multer |
| file | pnpm-lock.yaml |
| line | 1806 |
| description | OSV consultou 1495 pares nome/versão; 56 pares possuem 162 IDs distintos. Inclui dev, sem comprovação de exploração. Next 15.5.19 em faixa de advisory crítico. |
| evidence | pnpm-lock.yaml:1806; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: OSV consultou 1495 pares nome/versão; 56 pares possuem 162 IDs distintos. Inclui dev, sem comprovação de exploração. Next 15.5.19 em faixa de advisory crítico. |
| consequence | Superfície de ataque potencial em componentes publicados; urgência depende da configuração/alcance. |
| severity | ALTO |
| recommended_fix | Atualização compatível e reavaliação de cada advisory em sandbox, começando componentes runtime. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Scanner completo, alcance por importer, build/E2E e regressões de upload/auth. |

## A31 — Lint não executa automaticamente na configuração atual

| Campo | Detalhe |
|---|---|
| id | A31 |
| title | Lint não executa automaticamente na configuração atual |
| module | Qualidade |
| functionality | Lint não executa automaticamente na configuração atual |
| file | apps/backend/package.json |
| line | 10 |
| description | ESLint 9 backend não encontra eslint.config; next lint pede configuração interativa e sai com erro. |
| evidence | apps/backend/package.json:10; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: ESLint 9 backend não encontra eslint.config; next lint pede configuração interativa e sai com erro. |
| consequence | Sem gate repetível para problemas estáticos. |
| severity | MEDIO |
| recommended_fix | Configuração não interativa, lint sem --fix no CI e regras graduais. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | pnpm lint deve terminar com código determinístico sem prompt. |

## A32 — Rotação de refresh não é transacional e não revoga sessões na senha

| Campo | Detalhe |
|---|---|
| id | A32 |
| title | Rotação de refresh não é transacional e não revoga sessões na senha |
| module | Auth |
| functionality | Rotação de refresh não é transacional e não revoga sessões na senha |
| file | apps/backend/src/modules/auth/auth.service.ts |
| line | 87 |
| description | Token antigo é apagado antes de criar o novo; changePassword não invalida refreshTokens. |
| evidence | apps/backend/src/modules/auth/auth.service.ts:87; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Token antigo é apagado antes de criar o novo; changePassword não invalida refreshTokens. |
| consequence | Falha entre etapas perde sessão; sessões comprometidas sobrevivem à troca de senha. |
| severity | MEDIO |
| recommended_fix | Rotação atômica, revogação em eventos de conta e avaliação de hashing de refresh. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Concorrência/queda entre operações; senha nova deve revogar sessões conforme política. |

## A33 — Carregamento do portal falha como bloco único

| Campo | Detalhe |
|---|---|
| id | A33 |
| title | Carregamento do portal falha como bloco único |
| module | Portal |
| functionality | Carregamento do portal falha como bloco único |
| file | apps/frontend/src/components/pages/portal-dashboard-page.tsx |
| line | 101 |
| description | Sete APIs ficam em Promise.all e catch gera erro geral; recurso opcional indisponível impede atualização de todos. |
| evidence | apps/frontend/src/components/pages/portal-dashboard-page.tsx:101; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Sete APIs ficam em Promise.all e catch gera erro geral; recurso opcional indisponível impede atualização de todos. |
| consequence | Agenda/financeiro podem ficar inacessíveis por falha isolada em outro módulo. |
| severity | MEDIO |
| recommended_fix | Separar estado por recurso e erros acionáveis sem mascarar falha. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Falha isolada de arquivos deve manter agenda/financeiro acessíveis. |

## A34 — UI de mídia anuncia campos não persistidos e consumo estimado

| Campo | Detalhe |
|---|---|
| id | A34 |
| title | UI de mídia anuncia campos não persistidos e consumo estimado |
| module | Recursos |
| functionality | UI de mídia anuncia campos não persistidos e consumo estimado |
| file | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx |
| line | 143 |
| description | compartilhado/perguntas/duração/tamanho montados na UI não entram no POST; sharedMedia usa todos e storage soma números fixos. |
| evidence | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:143; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: compartilhado/perguntas/duração/tamanho montados na UI não entram no POST; sharedMedia usa todos e storage soma números fixos. |
| consequence | Controles visuais não representam persistência/privacidade real. |
| severity | MEDIO |
| recommended_fix | Persistir campos ou remover controles/estimativas apresentados como reais. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Criar quiz/recurso privado, recarregar e comparar com acesso no portal. |

## A35 — Trilha de auditoria pode ser forjada por usuário interno

| Campo | Detalhe |
|---|---|
| id | A35 |
| title | Trilha de auditoria pode ser forjada por usuário interno |
| module | Auditoria |
| functionality | Trilha de auditoria pode ser forjada por usuário interno |
| file | apps/backend/src/modules/audit/audit.controller.ts |
| line | 21 |
| description | Audit aceita body any e guard geral não restringe recurso; logs de CRUD não são emitidos sistematicamente. |
| evidence | apps/backend/src/modules/audit/audit.controller.ts:21; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Audit aceita body any e guard geral não restringe recurso; logs de CRUD não são emitidos sistematicamente. |
| consequence | Atribuição/ações declaradas podem ser falsas; ausência de rastreabilidade confiável. |
| severity | ALTO |
| recommended_fix | Eventos do servidor com identidade do contexto e acesso de leitura restrito; sem API livre de fabricação. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Usuário não pode atribuir evento a outra pessoa; CRUD crítico produz evento coerente. |

## A36 — Scheduler e Bull configurados sem jobs de lembretes detectados

| Campo | Detalhe |
|---|---|
| id | A36 |
| title | Scheduler e Bull configurados sem jobs de lembretes detectados |
| module | Automação |
| functionality | Scheduler e Bull configurados sem jobs de lembretes detectados |
| file | apps/backend/src/app.module.ts |
| line | 65 |
| description | Busca em todas as fontes não encontrou decoradores Cron/Process/Processor nem consumidor de lembretes. Fila é histórico de tentativas. |
| evidence | apps/backend/src/app.module.ts:65; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Busca em todas as fontes não encontrou decoradores Cron/Process/Processor nem consumidor de lembretes. Fila é histórico de tentativas. |
| consequence | Lembretes de 24h, reenvio e alertas de evasão não funcionam como automação comprovada. |
| severity | MEDIO |
| recommended_fix | Implementar jobs com retries, deduplicação, horários de negócio e monitoramento. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Relógio controlado, provedor falso e confirmação da fila sem envios reais. |

## A37 — Portal bloqueia zoom e faltam garantias de foco em vários modais

| Campo | Detalhe |
|---|---|
| id | A37 |
| title | Portal bloqueia zoom e faltam garantias de foco em vários modais |
| module | Acessibilidade |
| functionality | Portal bloqueia zoom e faltam garantias de foco em vários modais |
| file | apps/frontend/src/app/portal/layout.tsx |
| line | 7 |
| description | viewport maximumScale=1 e userScalable=false; numerosos modais customizados não expõem padrão de foco/ARIA comparável à landing. |
| evidence | apps/frontend/src/app/portal/layout.tsx:7; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: viewport maximumScale=1 e userScalable=false; numerosos modais customizados não expõem padrão de foco/ARIA comparável à landing. |
| consequence | Barreira de leitura/teclado; auditoria visual/device/screen reader não executada. |
| severity | BAIXO |
| recommended_fix | Permitir zoom e padronizar diálogo/labels/foco; testar teclado e leitor de tela. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Testes automatizados de acessibilidade e inspeção humana em mobile. |

## A38 — Backup de deploy não inclui storage e não é restauração comprovada

| Campo | Detalhe |
|---|---|
| id | A38 |
| title | Backup de deploy não inclui storage e não é restauração comprovada |
| module | Recuperação |
| functionality | Backup de deploy não inclui storage e não é restauração comprovada |
| file | scripts/deploy-vps.sh |
| line | 10 |
| description | Script salva banco/env/ecosystem; não copia arquivos enviados, sessão WhatsApp nem configuração Nginx. |
| evidence | scripts/deploy-vps.sh:10; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Script salva banco/env/ecosystem; não copia arquivos enviados, sessão WhatsApp nem configuração Nginx. |
| consequence | Restaurar banco pode deixar anexos ausentes; backup parcial não comprova recuperação do serviço. |
| severity | ALTO |
| recommended_fix | Backup consistente banco+storage/config, retenção e teste de restauração isolado. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Restaurar banco e amostra de anexos, verificando hashes e permissões. |

## A39 — Contrato pode apontar a um PDF que nunca foi gerado

| Campo | Detalhe |
|---|---|
| id | A39 |
| title | Contrato pode apontar a um PDF que nunca foi gerado |
| module | Contratos |
| functionality | Contrato pode apontar a um PDF que nunca foi gerado |
| file | apps/frontend/src/components/pages/contratos-page.tsx |
| line | 137 |
| description | Tela grava caminho sintético quando modelo não tem arquivo; drawer também informa geração sem criar PDF físico. |
| evidence | apps/frontend/src/components/pages/contratos-page.tsx:137; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Tela grava caminho sintético quando modelo não tem arquivo; drawer também informa geração sem criar PDF físico. |
| consequence | Fluxo retorna sucesso mas destino documental não existe. |
| severity | ALTO |
| recommended_fix | Gerar documento físico ou exigir anexo antes de declarar pronto. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Após cadastro, conferir arquivo físico e download privado real. |

## A40 — Modelos de contrato e selfies não têm caminho privado completo

| Campo | Detalhe |
|---|---|
| id | A40 |
| title | Modelos de contrato e selfies não têm caminho privado completo |
| module | Documentos |
| functionality | Modelos de contrato e selfies não têm caminho privado completo |
| file | apps/backend/src/modules/arquivos/private-storage.controller.ts |
| line | 16 |
| description | Download privado não consulta ModeloContrato nem RegistroPonto; link de modelo usa /storage direto e lightbox recebe caminho relativo. |
| evidence | apps/backend/src/modules/arquivos/private-storage.controller.ts:16; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Download privado não consulta ModeloContrato nem RegistroPonto; link de modelo usa /storage direto e lightbox recebe caminho relativo. |
| consequence | Modelos e selfies podem não abrir após remoção de storage público; conferir sem expor dados. |
| severity | ALTO |
| recommended_fix | Endpoints privados próprios com política por titular/admin e root de storage comum. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Download autorizado passa, anônimo e usuário alheio falham; link UI correto. |

## A41 — Não foi encontrado onboarding administrativo de conta do responsável

| Campo | Detalhe |
|---|---|
| id | A41 |
| title | Não foi encontrado onboarding administrativo de conta do responsável |
| module | Portal/Contas |
| functionality | Não foi encontrado onboarding administrativo de conta do responsável |
| file | apps/backend/src/modules/pacientes/dto/create-paciente.dto.ts |
| line | 16 |
| description | Responsavel possui senhaPortal/ativoPortal e login, mas não há endpoint de ativação/convite/troca de senha do responsável; cadastro clínico não resolve isso. |
| evidence | apps/backend/src/modules/pacientes/dto/create-paciente.dto.ts:16; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Responsavel possui senhaPortal/ativoPortal e login, mas não há endpoint de ativação/convite/troca de senha do responsável; cadastro clínico não resolve isso. |
| consequence | Famílias novas podem ficar sem acesso operacional apesar do portal existir. |
| severity | ALTO |
| recommended_fix | Convite/ativação segura vinculada à criança e recuperação de acesso. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Família recém-cadastrada conclui convite/login e acessa apenas a própria criança. |

## A42 — Aplicativo Vite independente usa dados e confirmações locais

| Campo | Detalhe |
|---|---|
| id | A42 |
| title | Aplicativo Vite independente usa dados e confirmações locais |
| module | Portal mobile |
| functionality | Aplicativo Vite independente usa dados e confirmações locais |
| file | apps/portal-app/src/App.tsx |
| line | 22 |
| description | Telas fixas usam família/sessões estáticas e useState sem chamada API, sem login. Diferente do portal Next publicado. |
| evidence | apps/portal-app/src/App.tsx:22; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Telas fixas usam família/sessões estáticas e useState sem chamada API, sem login. Diferente do portal Next publicado. |
| consequence | Build de app não significa produto mobile integrado; risco de distribuir demonstração. |
| severity | MEDIO |
| recommended_fix | Conectar autenticação/API ou deixar explicitamente demonstrativo e não distribuir como funcional. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | E2E com família sintética e persistência consultada após reinício. |

## A43 — Integrações externas sem credenciais/pareamento operacional

| Campo | Detalhe |
|---|---|
| id | A43 |
| title | Integrações externas sem credenciais/pareamento operacional |
| module | Comunicação/IA |
| functionality | Integrações externas sem credenciais/pareamento operacional |
| file | apps/ai-service/index.js |
| line | 11 |
| description | Estado lido na VPS: IA indisponível por placeholder; SMTP ausente e WhatsApp aguardando QR. Não houve envio real nesta auditoria. |
| evidence | apps/ai-service/index.js:11; evidências AST, cenários AU e/ou metadados conforme descrição |
| root_cause | Fato de implementação: Estado lido na VPS: IA indisponível por placeholder; SMTP ausente e WhatsApp aguardando QR. Não houve envio real nesta auditoria. |
| consequence | Resumo clínico, email e WhatsApp não foram homologados ponta a ponta. |
| severity | MEDIO |
| recommended_fix | Configurar credenciais reais via canal seguro e homologar com destinatário autorizado. |
| dependencies | Matriz de autorização e ambiente de teste isolado; preservar contratos dos consumidores mapeados em 06. |
| validation_method | Provedor aceita a operação, falha não retorna sucesso, trilha de tentativa preservada. |

## Referências técnicas

[NestJS: validação e metadados](https://docs.nestjs.com/techniques/validation); [Prisma: transações e nested writes](https://www.prisma.io/docs/orm/v6/prisma-client/queries/transactions); [OWASP: encoding contra XSS](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).

Advisories de amostra: [Next](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [Multer](https://github.com/advisories/GHSA-44fp-w29j-9vj5), [Nest](https://github.com/advisories/GHSA-36xv-jgw5-4q75), [Axios](https://github.com/advisories/GHSA-3pq3-5fj3-cg6v). Os ranges e severidades originais estão em evidências; alcance/explorabilidade exigem confirmação.
