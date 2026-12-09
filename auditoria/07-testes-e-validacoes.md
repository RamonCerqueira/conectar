# 07 — Testes e validações

Snapshot somente leitura. Testes de persistência históricos da implantação não são contados como executados nesta auditoria. Compilação TypeScript não é aprovação funcional.

**49 verificações planejadas: 34 aprovadas no escopo descrito, 10 falharam (8 cenários sintéticos e 2 execuções de lint), 5 não executadas.** Scanner OSV aprovado significa consulta concluída, não dependências sem vulnerabilidade.

## TYPE-1 — Compilação estática

| Campo | Resultado |
|---|---|
| test_id | TYPE-1 |
| module | backend |
| functionality | Compilação estática |
| scenario | TypeScript sem emissão |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Exit 0 |
| actual_result | Exit 0 |
| execution_method | tsc --noEmit --incremental false |
| evidence | evidencias/07-types-backend.md |
| status | CONSISTENTE |

## TYPE-2 — Compilação estática

| Campo | Resultado |
|---|---|
| test_id | TYPE-2 |
| module | frontend |
| functionality | Compilação estática |
| scenario | TypeScript sem emissão |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Exit 0 |
| actual_result | Exit 0 |
| execution_method | tsc --noEmit --incremental false |
| evidence | evidencias/07-types-frontend.md |
| status | CONSISTENTE |

## TYPE-3 — Compilação estática

| Campo | Resultado |
|---|---|
| test_id | TYPE-3 |
| module | landingpage |
| functionality | Compilação estática |
| scenario | TypeScript sem emissão |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Exit 0 |
| actual_result | Exit 0 |
| execution_method | tsc --noEmit --incremental false |
| evidence | evidencias/07-types-landingpage.md |
| status | CONSISTENTE |

## TYPE-4 — Compilação estática

| Campo | Resultado |
|---|---|
| test_id | TYPE-4 |
| module | portal-app |
| functionality | Compilação estática |
| scenario | TypeScript sem emissão |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Exit 0 |
| actual_result | Exit 0 |
| execution_method | tsc --noEmit --incremental false |
| evidence | evidencias/07-types-portal-app.md |
| status | CONSISTENTE |

## UNIT-1 — DTO/cadastro

| Campo | Resultado |
|---|---|
| test_id | UNIT-1 |
| module | cadastro |
| functionality | DTO/cadastro |
| scenario | Script de contrato existente |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Script conclui sem assertion failure |
| actual_result | Scripts concluíram com mensagens PASS |
| execution_method | Node, dependências em memória quando substituídas |
| evidence | evidencias/07-testes-contratos.md |
| status | CONSISTENTE |

## UNIT-2 — Escopo do portal

| Campo | Resultado |
|---|---|
| test_id | UNIT-2 |
| module | portal |
| functionality | Escopo do portal |
| scenario | Script de contrato existente |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Script conclui sem assertion failure |
| actual_result | Scripts concluíram com mensagens PASS |
| execution_method | Node, dependências em memória quando substituídas |
| evidence | evidencias/07-testes-contratos.md |
| status | CONSISTENTE |

## UNIT-3 — Falhas de provedores

| Campo | Resultado |
|---|---|
| test_id | UNIT-3 |
| module | comunicacao |
| functionality | Falhas de provedores |
| scenario | Script de contrato existente |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Script conclui sem assertion failure |
| actual_result | Scripts concluíram com mensagens PASS |
| execution_method | Node, dependências em memória quando substituídas |
| evidence | evidencias/07-testes-contratos.md |
| status | CONSISTENTE |

## AU-01 — Permissão FINANCEIRO PUT /api/profissionais/prof-a

| Campo | Resultado |
|---|---|
| test_id | AU-01 |
| module | backend/offline |
| functionality | Permissão FINANCEIRO PUT /api/profissionais/prof-a |
| scenario | Permissão FINANCEIRO PUT /api/profissionais/prof-a |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | 403 |
| actual_result | guard autorizou |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## AU-02 — Permissão FINANCEIRO GET /api/prontuarios/paciente/child-a

| Campo | Resultado |
|---|---|
| test_id | AU-02 |
| module | backend/offline |
| functionality | Permissão FINANCEIRO GET /api/prontuarios/paciente/child-a |
| scenario | Permissão FINANCEIRO GET /api/prontuarios/paciente/child-a |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | 403 |
| actual_result | guard autorizou |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## AU-03 — Permissão PSICOLOGO GET /api/relatorios/financeiro

| Campo | Resultado |
|---|---|
| test_id | AU-03 |
| module | backend/offline |
| functionality | Permissão PSICOLOGO GET /api/relatorios/financeiro |
| scenario | Permissão PSICOLOGO GET /api/relatorios/financeiro |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | 403 |
| actual_result | guard autorizou |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## AU-04 — Profissional rejeita escrita aninhada de perfil

| Campo | Resultado |
|---|---|
| test_id | AU-04 |
| module | backend/offline |
| functionality | Profissional rejeita escrita aninhada de perfil |
| scenario | Profissional rejeita escrita aninhada de perfil |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | rejeitar relação usuario |
| actual_result | objeto relacional encaminhado ao Prisma (mock) |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## AU-05 — Agenda rejeita término anterior ao início

| Campo | Resultado |
|---|---|
| test_id | AU-05 |
| module | backend/offline |
| functionality | Agenda rejeita término anterior ao início |
| scenario | Agenda rejeita término anterior ao início |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | erro de intervalo inválido |
| actual_result | 0 erros de validação |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## AU-06 — Meta não deixa histórico após falha na atualização

| Campo | Resultado |
|---|---|
| test_id | AU-06 |
| module | backend/offline |
| functionality | Meta não deixa histórico após falha na atualização |
| scenario | Meta não deixa histórico após falha na atualização |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | zero escritas persistentes |
| actual_result | 1 escrita de histórico antes da falha |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## AU-07 — Atualização de paciente persiste responsáveis

| Campo | Resultado |
|---|---|
| test_id | AU-07 |
| module | backend/offline |
| functionality | Atualização de paciente persiste responsáveis |
| scenario | Atualização de paciente persiste responsáveis |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | persistência ou rejeição explícita |
| actual_result | responsaveis presente no update: false |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## AU-08 — Sincronização offline evita envio simultâneo duplicado

| Campo | Resultado |
|---|---|
| test_id | AU-08 |
| module | backend/offline |
| functionality | Sincronização offline evita envio simultâneo duplicado |
| scenario | Sincronização offline evita envio simultâneo duplicado |
| preconditions | Dados exclusivamente sintéticos; sem conexão do mock ao banco |
| expected_result | 1 envio |
| actual_result | 2 envios para 1 rascunho |
| execution_method | Classes reais com Prisma/API/Passport substituídos em memória |
| evidence | evidencias/07-cenarios-sinteticos.md |
| status | FALHOU |

## HTTP-01 — https://institutoconectar.net.br

| Campo | Resultado |
|---|---|
| test_id | HTTP-01 |
| module | HTTP público |
| functionality | https://institutoconectar.net.br |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 200 |
| actual_result | 200 → https://institutoconectar.net.br |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-02 — https://www.institutoconectar.net.br

| Campo | Resultado |
|---|---|
| test_id | HTTP-02 |
| module | HTTP público |
| functionality | https://www.institutoconectar.net.br |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 200 |
| actual_result | 200 → https://institutoconectar.net.br/ |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-03 — https://app.institutoconectar.net.br/login

| Campo | Resultado |
|---|---|
| test_id | HTTP-03 |
| module | HTTP público |
| functionality | https://app.institutoconectar.net.br/login |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 200 |
| actual_result | 200 → https://app.institutoconectar.net.br/login |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-04 — https://app.institutoconectar.net.br/portal

| Campo | Resultado |
|---|---|
| test_id | HTTP-04 |
| module | HTTP público |
| functionality | https://app.institutoconectar.net.br/portal |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 200 |
| actual_result | 200 → https://app.institutoconectar.net.br/portal |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-05 — https://app.institutoconectar.net.br/portal/login

| Campo | Resultado |
|---|---|
| test_id | HTTP-05 |
| module | HTTP público |
| functionality | https://app.institutoconectar.net.br/portal/login |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 200 |
| actual_result | 200 → https://app.institutoconectar.net.br/portal/login |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-06 — https://api.institutoconectar.net.br/api

| Campo | Resultado |
|---|---|
| test_id | HTTP-06 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 200 |
| actual_result | 200 → https://api.institutoconectar.net.br/api |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-07 — https://api.institutoconectar.net.br/api/docs

| Campo | Resultado |
|---|---|
| test_id | HTTP-07 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/docs |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 200 |
| actual_result | 200 → https://api.institutoconectar.net.br/api/docs |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-08 — https://api.institutoconectar.net.br/api/pacientes

| Campo | Resultado |
|---|---|
| test_id | HTTP-08 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/pacientes |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/pacientes |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-09 — https://api.institutoconectar.net.br/api/profissionais

| Campo | Resultado |
|---|---|
| test_id | HTTP-09 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/profissionais |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/profissionais |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-10 — https://api.institutoconectar.net.br/api/prontuarios/paciente/synthetic

| Campo | Resultado |
|---|---|
| test_id | HTTP-10 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/prontuarios/paciente/synthetic |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/prontuarios/paciente/synthetic |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-11 — https://api.institutoconectar.net.br/api/financeiro

| Campo | Resultado |
|---|---|
| test_id | HTTP-11 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/financeiro |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/financeiro |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-12 — https://api.institutoconectar.net.br/api/contratos

| Campo | Resultado |
|---|---|
| test_id | HTTP-12 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/contratos |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/contratos |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-13 — https://api.institutoconectar.net.br/api/materiais

| Campo | Resultado |
|---|---|
| test_id | HTTP-13 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/materiais |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/materiais |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-14 — https://api.institutoconectar.net.br/api/laudos

| Campo | Resultado |
|---|---|
| test_id | HTTP-14 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/laudos |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/laudos |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-15 — https://api.institutoconectar.net.br/api/audit

| Campo | Resultado |
|---|---|
| test_id | HTTP-15 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/audit |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/audit |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-16 — https://api.institutoconectar.net.br/api/agenda

| Campo | Resultado |
|---|---|
| test_id | HTTP-16 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/agenda |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/agenda |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-17 — https://api.institutoconectar.net.br/api/usuarios

| Campo | Resultado |
|---|---|
| test_id | HTTP-17 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/usuarios |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/usuarios |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-18 — https://api.institutoconectar.net.br/api/arquivos

| Campo | Resultado |
|---|---|
| test_id | HTTP-18 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/arquivos |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/arquivos |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-19 — https://api.institutoconectar.net.br/api/comunicacao/integracoes/status

| Campo | Resultado |
|---|---|
| test_id | HTTP-19 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/api/comunicacao/integracoes/status |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 401 |
| actual_result | 401 → https://api.institutoconectar.net.br/api/comunicacao/integracoes/status |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-20 — https://api.institutoconectar.net.br/.env

| Campo | Resultado |
|---|---|
| test_id | HTTP-20 |
| module | HTTP público |
| functionality | https://api.institutoconectar.net.br/.env |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 404 |
| actual_result | 404 → https://api.institutoconectar.net.br/.env |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## HTTP-21 — preflight painel

| Campo | Resultado |
|---|---|
| test_id | HTTP-21 |
| module | HTTP público |
| functionality | preflight painel |
| scenario | GET ou preflight sem credenciais |
| preconditions | Produção; somente requisições sem credenciais e sem mutação |
| expected_result | 204 |
| actual_result | 204 |
| execution_method | urllib com validação TLS |
| evidence | evidencias/07-http-publico.md |
| status | CONSISTENTE |

## LINT-1 — Linter

| Campo | Resultado |
|---|---|
| test_id | LINT-1 |
| module | backend |
| functionality | Linter |
| scenario | Execução não interativa sem --fix |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Lint executável |
| actual_result | Configuração ausente/prompt; exit 1 |
| execution_method | eslint src ou CI=1 next lint |
| evidence | evidencias/07-lint-backend.md |
| status | FALHOU |

## LINT-2 — Linter

| Campo | Resultado |
|---|---|
| test_id | LINT-2 |
| module | frontend |
| functionality | Linter |
| scenario | Execução não interativa sem --fix |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Lint executável |
| actual_result | Configuração ausente/prompt; exit 1 |
| execution_method | eslint src ou CI=1 next lint |
| evidence | evidencias/07-lint-frontend.md |
| status | FALHOU |

## SEC-01 — Scanner OSV

| Campo | Resultado |
|---|---|
| test_id | SEC-01 |
| module | Dependências |
| functionality | Scanner OSV |
| scenario | Consulta de todas as versões identificadas |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Consulta termina e gera evidência |
| actual_result | 1495 consultadas; 56 pares com 162 IDs; explorabilidade não validada |
| execution_method | OSV querybatch |
| evidence | evidencias/05-osv-lockfile.md |
| status | CONSISTENTE |

## DB-01 — Presença estrutural

| Campo | Resultado |
|---|---|
| test_id | DB-01 |
| module | Banco |
| functionality | Presença estrutural |
| scenario | Comparar tabelas dos modelos |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | 43 tabelas de domínio presentes |
| actual_result | 43/43 presentes + tabela de migrations |
| execution_method | Parser schema Prisma e dump schema-only |
| evidence | evidencias/04-schema-vps.md |
| status | CONSISTENTE |

## DB-02 — Integridade referencial

| Campo | Resultado |
|---|---|
| test_id | DB-02 |
| module | Banco |
| functionality | Integridade referencial |
| scenario | Contagens de órfãos |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Zero órfãos nas relações examinadas |
| actual_result | Zero em 42 FKs e 2 referências lógicas |
| execution_method | psql BEGIN READ ONLY, timeout 5s |
| evidence | evidencias/04-integridade-orfaos.md |
| status | CONSISTENTE |

## NODE-1 — Sintaxe Node

| Campo | Resultado |
|---|---|
| test_id | NODE-1 |
| module | ai-service |
| functionality | Sintaxe Node |
| scenario | Verificar parse JavaScript |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Exit 0 |
| actual_result | Exit 0 |
| execution_method | node --check |
| evidence | evidencias/07-node-check.md |
| status | CONSISTENTE |

## NODE-2 — Sintaxe Node

| Campo | Resultado |
|---|---|
| test_id | NODE-2 |
| module | whatsapp-service |
| functionality | Sintaxe Node |
| scenario | Verificar parse JavaScript |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Exit 0 |
| actual_result | Exit 0 |
| execution_method | node --check |
| evidence | evidencias/07-node-check.md |
| status | CONSISTENTE |

## BASE-01 — Preservação

| Campo | Resultado |
|---|---|
| test_id | BASE-01 |
| module | Auditoria |
| functionality | Preservação |
| scenario | Hash antes/depois da fase somente leitura |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Nenhuma alteração em implementação |
| actual_result | 332 arquivos preservados |
| execution_method | SHA-256 |
| evidence | evidencias/00-preservacao.md |
| status | CONSISTENTE |

## NV-1 — Build de produção novo

| Campo | Resultado |
|---|---|
| test_id | NV-1 |
| module | Limitações |
| functionality | Build de produção novo |
| scenario | Build de produção novo |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Validação em ambiente isolado |
| actual_result | NÃO EXECUTADO: Não executar build na instalação publicada, pois sobrescreve dist/.next; builds anteriores são históricos e não foram recontados. |
| execution_method | Não executado |
| evidence | Relatórios 02/07/08 |
| status | NAO_VALIDADO |

## NV-2 — Integração CRUD/persistência

| Campo | Resultado |
|---|---|
| test_id | NV-2 |
| module | Limitações |
| functionality | Integração CRUD/persistência |
| scenario | Integração CRUD/persistência |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Validação em ambiente isolado |
| actual_result | NÃO EXECUTADO: Scripts existentes escrevem usuários, pagamentos, config e arquivos; sem banco de auditoria autorizado para mutação durante snapshot somente leitura. |
| execution_method | Não executado |
| evidence | Relatórios 02/07/08 |
| status | NAO_VALIDADO |

## NV-3 — E2E navegador autenticado

| Campo | Resultado |
|---|---|
| test_id | NV-3 |
| module | Limitações |
| functionality | E2E navegador autenticado |
| scenario | E2E navegador autenticado |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Validação em ambiente isolado |
| actual_result | NÃO EXECUTADO: Sem navegador funcional e sem conta sintética de auditoria neste snapshot; nenhuma alteração de senha/conta real. |
| execution_method | Não executado |
| evidence | Relatórios 02/07/08 |
| status | NAO_VALIDADO |

## NV-4 — Carga/concorrência real

| Campo | Resultado |
|---|---|
| test_id | NV-4 |
| module | Limitações |
| functionality | Carga/concorrência real |
| scenario | Carga/concorrência real |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Validação em ambiente isolado |
| actual_result | NÃO EXECUTADO: Não gerar stress em produção; requer sandbox e dataset sintético. |
| execution_method | Não executado |
| evidence | Relatórios 02/07/08 |
| status | NAO_VALIDADO |

## NV-5 — Acessibilidade/mobile visual

| Campo | Resultado |
|---|---|
| test_id | NV-5 |
| module | Limitações |
| functionality | Acessibilidade/mobile visual |
| scenario | Acessibilidade/mobile visual |
| preconditions | Código da VPS correspondente ao snapshot; sem escrita em produção |
| expected_result | Validação em ambiente isolado |
| actual_result | NÃO EXECUTADO: Sem inspeção real em dispositivos/leitor de tela; classes CSS e AST não substituem isso. |
| execution_method | Não executado |
| evidence | Relatórios 02/07/08 |
| status | NAO_VALIDADO |

## Cobertura ausente e ferramentas

Não há suíte Jest/spec nem configuração E2E encontrada no código versionado, além dos scripts listados no inventário. `integration_tests.py` contém credenciais fixas e operações com estado; não foi executado contra dados reais. `verify-payments-security.cjs` exige escrita explícita de configuração de teste; também não foi executado na produção nesta auditoria.

O cliente pnpm audit falhou por integrity; isso não foi contado como teste de vulnerabilidades aprovado. O fallback OSV está registrado em SEC-01. A matriz de fluxos distingue inspeção estática, cenários unitários e runtime. Nenhum teste não executado foi promovido a sucesso.
