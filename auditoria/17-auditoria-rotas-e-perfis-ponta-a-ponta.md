# Auditoria Completa de Rotas, Funcionalidades e Perfis (Ponta a Ponta)

- **Data da auditoria:** 08/12/2026
- **Escopo inspecionado:** Checkout atual em `e:\PROJETOS\conectar` (incluindo o lote 3 em andamento com 50 arquivos modificados + 2 migrações Prisma ainda não publicadas na VPS).
- **Aplicações auditadas:** `apps/backend` (25 controllers, ~145 rotas REST + 2 gateways WebSocket), `apps/frontend` (31 rotas Next.js App Router), `apps/landingpage`, `apps/portal-app`, `apps/ai-service`, `apps/whatsapp-service`.
- **Perfis de usuário (`PerfilUsuario` em `apps/backend/prisma/schema.prisma:20-35`):** 14 perfis:
  - **Gestão/Administração:** `ADMINISTRADOR`, `DIRETOR`, `COORDENADOR`
  - **Operacional:** `RECEPCAO`, `FINANCEIRO`
  - **Equipe Clínica Restrita (`isRestrictedClinician`):** `PSICOLOGO`, `PSICOPEDAGOGO`, `NEUROPSICÓLOGO`, `FONOAUDIOLOGO`, `TERAPEUTA_OCUPACIONAL`, `PEDAGOGO`, `SUPERVISOR`, `MEDICO` *(em implementação no lote 3)*
  - **Família / Portal:** `PAIS`

---

## 1. Limitações de Execução (Fatos vs. Validação Dinâmica)

- **Ambiente local sem `node_modules`:** `apps/backend/node_modules`, `apps/frontend/node_modules` e `node_modules` raiz não estão instalados nesta máquina (`prisma generate` retornou exit code 1: `'prisma' não é reconhecido`).
- **Sem credenciais de VPS/API nesta sessão:** `VPS_SSH_PASSWORD`, `RAMON_PASSWORD` e credenciais de IA/SMTP/WhatsApp não estão presentes no ambiente.
- **Classificação rigorosa:** Todos os achados abaixo foram comprovados por **inspeção estática direta de código-fonte** (caminhos e linhas exatas). A execução dinâmica HTTP/SQL/E2E em navegador para os novos fluxos e para o lote 3 permanece classificada como **`NAO_VALIDADO`** até execução em sandbox com banco PostgreSQL/Prisma ativo e na VPS publicada.

---

## 2. Novos Achados Críticos e Altos de Rotas & Perfis (Descobertos nesta Auditoria)

Estes problemas existem **no código atual** (inclusive já somando as proteções das releases 1 e 2 e o lote 3 local) e quebram isolamento de dados, autorização ou fluxos ponta a ponta:

| ID | Gravidade | Rota / Módulo | Perfis Afetados | Evidência Técnica | Impacto Real |
|---|---|---|---|---|---|
| **R01** | **CRÍTICO (P0)** | `GET /api/pacientes/:id/prontuarios`<br>`GET /api/pacientes/:id/evolucao`<br>`GET /api/pacientes/:id/timeline` | `RECEPCAO` | `apps/backend/src/modules/auth/guards/jwt-auth.guard.ts:33-36` bloqueia apenas `resource` igual a `'prontuarios'`, etc., mas nessas rotas `resource === 'pacientes'`. `ClinicalScopeGuard` (`clinical-scope.guard.ts:15`) só atua para `isRestrictedClinician`. `PacientesController` (`pacientes.controller.ts:99-127`) não possui verificação de perfil. | **Bypass total de sigilo clínico:** `RECEPCAO` consegue ler todos os prontuários, evoluções e linha do tempo clínica de qualquer paciente via sub-rotas de `/pacientes/:id/*`. |
| **R02** | **ALTO (P1)** | `GET /api/pacientes/:id/financeiro` | `RECEPCAO`, `COORDENADOR`, todos os 8 perfis clínicos (`PSICOLOGO`, `MEDICO`, etc.) | `jwt-auth.guard.ts:52-55` protege apenas `path.startsWith('/financeiro')`. `PacientesController.getFinanceiro` (`pacientes.controller.ts:117-121`) não restringe perfil. | **Bypass de sigilo financeiro:** recepção, coordenação e qualquer clínico vinculado ao paciente conseguem consultar o histórico financeiro do paciente. |
| **R03** | **ALTO (P1)** | `GET /api/relatorios/pacientes`<br>`GET /api/relatorios/atendimentos` | `FINANCEIRO` | `jwt-auth.guard.ts:44` restringe apenas `/relatorios/financeiro` e `/dashboard/financeiro`. `RelatoriosController` (`relatorios.controller.ts:13-37`) delega para `RelatoriosService`, que só filtra para `isRestrictedClinician`. | `FINANCEIRO` (explicitamente bloqueado de agenda/salas em `jwt-auth.guard.ts:26-28`) obtém relatórios completos de pacientes e atendimentos clínicos. |
| **R04** | **ALTO (P1)** | `POST /api/agenda` (Portal dos Pais) | `PAIS` | `jwt-auth.guard.ts:81` libera `POST /agenda` verificando apenas `req.body?.pacienteId === parent.pacienteId`. | Responsável pode enviar `status` arbitrário (ex.: `CONFIRMADO` ou `PRESENTE`), `valor`, `recorrencia` ou agendar sem validação de regras próprias do portal. |
| **R05** | **ALTO (P1)** | `POST /api/comunicacao/chatbot/interagir` ← `landingpage` | Público / Visitantes | `apps/landingpage/src/components/ChatbotWidget.tsx:49,79` chama `POST ${apiBase}/comunicacao/chatbot/interagir` sem token JWT. Em `apps/backend/src/modules/comunicacao/comunicacao.controller.ts:98`, a rota **não** tem `@Public()` e exige perfil interno (`jwt-auth.guard.ts:56`). | **Fluxo público quebrado (401 Unauthorized):** o chatbot da landing page falha sempre ao tentar interagir com o backend. |
| **R06** | **ALTO (P1)** | `agenda-page.tsx` → `POST /api/financeiro` | `RECEPCAO`, `COORDENADOR`, 8 perfis clínicos | `apps/frontend/src/components/pages/agenda-page.tsx:215` executa `api.post("/financeiro", payload)` no checkout de consulta paga na recepção. `jwt-auth.guard.ts:52-55` bloqueia `/financeiro` para todos exceto `ADMINISTRADOR`, `DIRETOR`, `FINANCEIRO`. | **Fluxo operacional quebrado (403 Forbidden):** a recepção (principal usuária do checkout da agenda) recebe erro ao registrar consulta paga na recepção. |
| **R07** | **ALTO (P1)** | `/arquivos` (Sidebar) → `GET /api/arquivos` | `FINANCEIRO` | `apps/frontend/src/components/layout/app-sidebar.tsx:140` exibe o menu **Arquivos** para `FINANCEIRO`, mas `jwt-auth.guard.ts:57` bloqueia `FINANCEIRO` em `/arquivos` (403). | Menu exibe módulo inacessível; ao abrir `/arquivos`, o usuário `FINANCEIRO` cai em erro 403. |
| **R08** | **ALTO (P1)** | `/frequencia` → `ProntuariosPage` | `RECEPCAO`, `FINANCEIRO` | `apps/frontend/src/components/pages/frequencia-page.tsx:5-7` renderiza `<ProntuariosPage defaultTab="frequencia" />`, que dispara `GET /prontuarios/paciente/:id`, `/plano-terapeutico`, `/avaliacoes` e `/exercicios` (`prontuarios-page.tsx:120-159`). | `RECEPCAO` tem permissão na API `/frequencia` (`jwt-auth.guard.ts:37`), mas **não consegue usar `/frequencia` na UI** porque todas as outras abas do prontuário retornam 403. Além disso, o alerta fixo do dashboard (`dashboard.service.ts:146-150`) manda até `FINANCEIRO` para `/frequencia`. |
| **R09** | **ALTO (P1)** | `DELETE /api/materiais/:id`, `DELETE /api/salas/:id`, `DELETE /api/pacientes/:id`, `DELETE /api/contratos/:id` | Clíncos (materiais), `RECEPCAO` (salas/pacientes/contratos), `FINANCEIRO` (contratos) | `ClinicalScopeGuard` não restringe escrita/exclusão em `/materiais`. `jwt-auth.guard.ts` não restringe `DELETE` de `/pacientes/:id`, `/salas/:id` ou `/contratos/:id` para `RECEPCAO` (nem `/contratos` para `FINANCEIRO`). | Exclusão/inativação destrutiva de cadastros estruturais liberada para perfis operacionais/clínicos sem separação de privilégios. |
| **R10** | **MÉDIO (P2)** | `GET /api/dashboard` e `GET /api/dashboard/alertas` | `FINANCEIRO` | `apps/backend/src/modules/dashboard/dashboard.service.ts:10-106,146-150` retorna métricas clínicas (`atendimentosHoje`, `ocupacaoProfissionais`) e alerta fixo estático apontando para `/frequencia` mesmo para `FINANCEIRO`. | Inconsistência de escopo com `jwt-auth.guard.ts:26-28` e alerta falso-positivo permanente (mesmo sem faltas). |
| **R11** | **MÉDIO (P2)** | `POST /api/agenda/checkin-qrcode` | Todos | `apps/backend/src/modules/agenda/agenda.service.ts:310` valida token estático hardcoded (`token !== 'totem-checkin-hoje'`). Além disso, `PAIS` é bloqueado nessa rota (`jwt-auth.guard.ts:92`). | Segredo fixo em código-fonte sem rotação/expiração; incompatível com check-in pelo Portal dos Pais. |
| **R12** | **MÉDIO (P2)** | Ausência de Route Guard no Frontend (`(app)/layout.tsx` e `portal/layout.tsx`) + `GET /api/auth/me` para `PAIS` | Todos | `apps/frontend/src/app/(app)/layout.tsx` e `portal/layout.tsx` não validam sessão nem perfil (e não há `middleware.ts`). `jwt-auth.guard.ts:71-80` bloqueia `GET /auth/me` para `PAIS`. | Acesso direto por URL renderiza o shell e dispara múltiplas requisições 401/403 antes do redirecionamento. |

---

## 3. Matriz Completa: Rotas Backend × Perfis de Usuário

Legenda de permissão **efetiva no código atual**:
- **OK**: Permitido com escopo adequado.
- **OK (Vínculo)**: Permitido para clínicos somente em pacientes vinculados (`ClinicalScopeGuard` / `linkedPatientWhere`).
- **OK (Próprio)**: Permitido somente para registros do próprio usuário/família.
- **403**: Bloqueado pelo servidor (`JwtAuthGuard` / `ClinicalScopeGuard` / `PerfisGuard` / controller).
- **⚠️ FALHA**: Comportamento inconsistente, bypass de segurança ou quebra funcional (referência `R01–R12` ou `A01–A44`).

### 3.1 Autenticação, Saúde e Auditoria

| Rota | Método | ADMIN / DIRETOR | COORDENADOR | RECEPCAO | FINANCEIRO | 8 Clínicos (incl. MEDICO*) | PAIS | Observação / Evidência |
|---|---|---|---|---|---|---|---|---|
| `/api` (`HealthController`) | `GET` | OK (`@Public`) | OK | OK | OK | OK | OK | `health.controller.ts:9-10` |
| `/api/auth/login` | `POST` | OK (`@Public`, throttle) | OK | OK | OK | OK | N/A | `auth.controller.ts:26-51` |
| `/api/auth/login-responsavel` | `POST` | N/A | N/A | N/A | N/A | N/A | OK (`@Public`, throttle) | `auth.controller.ts:53-77` |
| `/api/auth/refresh` | `POST` | OK (`@Public`, cookie) | OK | OK | OK | OK | OK | `auth.controller.ts:79-103` |
| `/api/auth/logout` | `POST` | OK | OK | OK | OK | OK | OK | `jwt-auth.guard.ts:72` |
| `/api/auth/me` | `GET` | OK | OK | OK | OK | OK | ⚠️ 403 (`R12`) | `jwt-auth.guard.ts:71-80` não libera `/auth/me` para `PAIS`. |
| `/api/audit` | `GET` | OK (`PerfisGuard`) | 403 | 403 | 403 | 403 | 403 | `audit.controller.ts:11-19` |
| `/api/audit/usuario/:usuarioId` | `GET` | OK (`PerfisGuard`) | 403 | 403 | 403 | 403 | 403 | `audit.controller.ts:21-24` |

### 3.2 Usuários, Profissionais e Dashboard

| Rota | Método | ADMIN / DIRETOR | COORDENADOR | RECEPCAO | FINANCEIRO | 8 Clínicos | PAIS | Observação / Evidência |
|---|---|---|---|---|---|---|---|---|
| `/api/usuarios` | `GET` | OK | 403 | 403 | OK (`jwt-auth.guard.ts:58`) | 403 | 403 | `FINANCEIRO` lê lista para folha/adiantamentos. |
| `/api/usuarios/:id` | `GET` | OK | OK (Próprio) | OK (Próprio) | OK (Próprio) | OK (Próprio) | 403 | `jwt-auth.guard.ts:59-62` |
| `/api/usuarios` | `POST` | OK | 403 | 403 | 403 | 403 | 403 | `jwt-auth.guard.ts:59-65` |
| `/api/usuarios/:id` | `PUT` | OK | OK (Próprio: `nome,foto`) | OK (Próprio: `nome,foto`) | OK (Próprio: `nome,foto`) | OK (Próprio: `nome,foto`) | 403 | `jwt-auth.guard.ts:63` |
| `/api/usuarios/:id/senha` | `PUT` | OK | OK (Próprio) | OK (Próprio) | OK (Próprio) | OK (Próprio) | 403 | `jwt-auth.guard.ts:64` |
| `/api/usuarios/:id` | `DELETE` | OK | 403 | 403 | 403 | 403 | 403 | Soft delete (`ativo: false`). |
| `/api/profissionais` | `GET` | OK (completo) | OK (resumido) | OK (resumido) | OK (completo) | OK (resumido) | OK (resumido) | `profissionais.controller.ts:13-20` |
| `/api/profissionais/:id` | `GET` | OK (completo) | OK (resumido) | OK (resumido) | OK (completo) | OK (próprio completo) | 403 | `profissionais.controller.ts:21-28` |
| `/api/profissionais` | `POST` | OK | 403 | 403 | 403 | 403 | 403 | Lote 3 adiciona `MEDICO` próprio (`A19`). |
| `/api/profissionais/:id` | `PUT` | OK | 403 | 403 | 403 | 403 | 403 | `jwt-auth.guard.ts:47-50` |
| `/api/profissionais/:id/agenda` | `GET` | OK | OK | OK | 403 | OK (Vínculo) | 403 | `jwt-auth.guard.ts:26-28` |
| `/api/dashboard` | `GET` | OK | OK (sem fin.) | OK (sem fin.) | ⚠️ Vazamento clínico (`R10`) | OK (Vínculo) | 403 | `dashboard.service.ts:10-106` |
| `/api/dashboard/hoje` | `GET` | OK | OK | OK | OK (`[]`) | OK (Vínculo) | 403 | `dashboard.service.ts:109` |
| `/api/dashboard/alertas` | `GET` | OK | OK | OK | ⚠️ Alerta fixo `/frequencia` (`R10`) | OK | 403 | `dashboard.service.ts:146-150` |
| `/api/dashboard/aniversariantes` | `GET` | OK | OK | OK | OK (`[]`) | OK (Vínculo) | 403 | `dashboard.service.ts:156-175` |
| `/api/dashboard/financeiro` | `GET` | OK | 403 | 403 | OK | 403 | 403 | `jwt-auth.guard.ts:44-46` |

### 3.3 Pacientes, Agenda e Salas

| Rota | Método | ADMIN / DIRETOR | COORDENADOR | RECEPCAO | FINANCEIRO | 8 Clínicos | PAIS | Observação / Evidência |
|---|---|---|---|---|---|---|---|---|
| `/api/pacientes` | `GET` | OK | OK | OK | OK (mínimo) | OK (Vínculo) | 403 | `pacientes.controller.ts:39-46` (paginação padrão 20: `A17`). |
| `/api/pacientes` | `POST` | OK | OK | OK | 403 | 403 | 403 | `clinical-scope.guard.ts:44` |
| `/api/pacientes/:id` | `GET` | OK | OK | OK | 403 | OK (Vínculo) | OK (Próprio) | `jwt-auth.guard.ts:40-43,76` |
| `/api/pacientes/:id` | `PUT` | OK | OK | OK | 403 | 403 | 403 | Responsáveis/diagnósticos corrigidos (A18 parcial: remoção explícita pendente). |
| `/api/pacientes/:id` | `DELETE` | OK | OK | ⚠️ Permitido (`R09`) | 403 | 403 | 403 | `RECEPCAO` pode inativar qualquer paciente. |
| `/api/pacientes/:id/foto` | `POST` | OK | OK | OK | 403 | OK (Vínculo) | 403 | Ignora `STORAGE_PATH` (`A08`); 500 se `!file`. |
| `/api/pacientes/:id/prontuarios` | `GET` | OK | OK | ⚠️ **BYPASS (`R01`)** | 403 | OK (Vínculo) | 403 | **CRÍTICO:** `RECEPCAO` lê prontuários! |
| `/api/pacientes/:id/evolucao` | `GET` | OK | OK | ⚠️ **BYPASS (`R01`)** | 403 | OK (Vínculo) | OK (Próprio) | **CRÍTICO:** `RECEPCAO` lê evolução clínica! |
| `/api/pacientes/:id/timeline` | `GET` | OK | OK | ⚠️ **BYPASS (`R01`)** | 403 | OK (Vínculo) | 403 | **CRÍTICO:** `RECEPCAO` lê timeline clínica! |
| `/api/pacientes/:id/agendamentos` | `GET` | OK | OK | OK | 403 | OK (Vínculo) | OK (Próprio) | OK |
| `/api/pacientes/:id/financeiro` | `GET` | OK | ⚠️ **BYPASS (`R02`)** | ⚠️ **BYPASS (`R02`)** | OK | ⚠️ **BYPASS (`R02`)** | OK (Próprio) | Recepção, coordenação e clínicos leem financeiro do paciente! |
| `/api/agenda` | `GET` | OK | OK | OK | 403 | OK (Vínculo) | 403 | `agenda.service.ts` aplica `patientRelationScope`. |
| `/api/agenda` | `POST` | OK | OK | OK | 403 | OK (Vínculo + próprio prof.) | ⚠️ Sem validação de campos (`R04`) | Recorrência sem atomicidade/checagem integral (`A10`). |
| `/api/agenda/disponibilidade` | `GET` | OK | OK | OK | 403 | OK | 403 | Retorna apenas faixas ocupadas. |
| `/api/agenda/:id` | `GET` | OK | OK | OK | 403 | OK (Vínculo) | 403 | `clinical-scope.guard.ts:60-71` |
| `/api/agenda/:id` | `PUT` | OK | OK | OK | 403 | OK (Vínculo + próprio prof.) | 403 | Remarcação pode ignorar conflito (`A11`). |
| `/api/agenda/:id/status` | `PATCH` | OK | OK | OK | 403 | OK (Vínculo + próprio prof.) | OK (Próprio: só `CONFIRMADO`) | Sem transação entre status/frequência/sala/lançamento (`A12`). |
| `/api/agenda/:id` | `DELETE` | OK | OK | OK | 403 | OK (Vínculo + próprio prof.) | 403 | Cancela agendamento. |
| `/api/agenda/checkin-qrcode` | `POST` | OK | OK | OK | 403 | 403 | 403 | Token hardcoded `'totem-checkin-hoje'` (`R11`). |
| `/api/agenda/lista-espera` | `GET/POST/DELETE` | OK | OK | OK | 403 | 403 | 403 | `clinical-scope.guard.ts:46` |
| `/api/agenda/bloqueios/*` | `GET/POST/DELETE` | OK | OK | OK | 403 | OK (Próprio prof.) | 403 | `clinical-scope.guard.ts:47-55` |
| `/api/salas` | `GET` | OK | OK | OK | 403 | OK (Vínculo na agendaHoje) | 403 | Fuso local UTC em `agendaHoje` (`A23`). |
| `/api/salas/:id` | `GET` | OK | OK | OK | 403 | OK | 403 | Expõe `usuario.email` dos profissionais da sala. |
| `/api/salas/:id/ocupacao-hoje` | `GET` | OK | OK | OK | 403 | OK (Vínculo) | 403 | OK |
| `/api/salas` / `:id` / `:id/alocacoes` | `POST/PUT/PATCH/DELETE` | OK | OK | ⚠️ Permitido (`R09`) | 403 | 403 | 403 | `RECEPCAO` pode excluir salas e alterar alocações. |

### 3.4 Prontuário, Avaliações, PTS, Frequência, Exercícios, Laudos, Escolar, IA e Materiais

| Rota | Método | ADMIN / DIRETOR | COORDENADOR | RECEPCAO | FINANCEIRO | 8 Clínicos | PAIS | Observação / Evidência |
|---|---|---|---|---|---|---|---|---|
| `/api/prontuarios/paciente/:id` | `GET` | OK | OK | 403 | 403 | OK (Vínculo) | OK (Próprio) | Verificar se notas internas clínicas devem ser ocultadas de `PAIS`. |
| `/api/prontuarios/:id` | `GET` | OK | OK | 403 | 403 | OK (Vínculo) | 403 | OK |
| `/api/prontuarios` | `POST` | OK | OK | 403 | 403 | OK (Vínculo) | 403 | Sem proteção contra duplicação offline (`A15/A16`). |
| `/api/prontuarios/:id` | `PUT` | OK | OK | 403 | 403 | OK (Autoria obrigatória) | 403 | `clinical-scope.guard.ts:109-112` |
| `/api/avaliacoes/tipos` | `GET` | OK | OK | 403 | 403 | OK | 403 | OK |
| `/api/avaliacoes/tipos` | `POST` | OK | OK | 403 | 403 | 403 | 403 | M-CHAT/SNAP-IV ainda incompletos (`A25`). |
| `/api/avaliacoes/paciente/:id` / `POST` | `GET/POST` | OK | OK | 403 | 403 | OK (Vínculo) | 403 | Body sem DTO (`A07`). |
| `/api/plano-terapeutico/*` | `GET/POST/PATCH` | OK | OK | 403 | 403 | OK (Vínculo) | `GET` Próprio | `PATCH /metas/:id/progresso` já transacional com DTO (`A14`). |
| `/api/frequencia` / `paciente/:id` / `POST` / `PUT` | `GET/POST/PUT` | OK | OK | OK (API) / ⚠️ Quebra UI (`R08`) | 403 | OK (Vínculo) | 403 | API libera `RECEPCAO`, mas UI `/frequencia` quebra com 403. |
| `/api/exercicios/*` | `GET/POST/PUT/DELETE` | OK | OK | 403 | 403 | OK (Vínculo) | `GET` + `PUT` limitado Próprio | `jwt-auth.guard.ts:87-91` |
| `/api/laudos/*` | `GET/POST/PUT/DELETE` | OK | OK | 403 | 403 | OK (Vínculo; `modelos` só leitura) | 403 | Sem fluxo de emissão PDF completo na UI (`A24`). |
| `/api/escolar/*` | `GET/POST/PUT/DELETE` | OK | OK | 403 | 403 | OK (Vínculo) | 403 | `clinical-scope.guard.ts:133-153` |
| `/api/ia/*` (7 endpoints `POST`) | `POST` | OK | OK | 403 | 403 | OK (Vínculo p/ paciente) | 403 | `GEMINI_API_KEY` ausente na VPS (`A43`). |
| `/api/materiais` | `GET` | OK | OK | 403 | 403 | OK | 403 | OK |
| `/api/materiais` / `:id` | `POST/PUT/DELETE` | OK | OK | 403 | 403 | ⚠️ Permitido (`R09`) | 403 | Qualquer clínico pode excluir materiais da clínica. |

### 3.5 Financeiro, Contratos, Arquivos, Relatórios, Ponto, Comunicação, Chat e Notificações

| Rota | Método | ADMIN / DIRETOR | COORDENADOR | RECEPCAO | FINANCEIRO | 8 Clínicos | PAIS | Observação / Evidência |
|---|---|---|---|---|---|---|---|---|
| `/api/financeiro/*` (CRUD, caixa, adiantamentos, repasses, DRE, resumo, inadimplentes) | `GET/POST/PUT/DELETE` | OK | 403 | 403 (⚠️ `R06` na agenda) | OK | 403 | 403 | Problemas `A20` (caixa) e `A21` (repasses sem idempotência) pendentes. |
| `/api/financeiro/meus-contracheques` | `GET` | OK | OK | OK | OK | OK | 403 | `jwt-auth.guard.ts:53` |
| `/api/financeiro/:id/holerite` | `GET` | OK | OK (Próprio) | OK (Próprio) | OK | OK (Próprio) | 403 | `payment-documents.controller.ts:26-28` |
| `/api/financeiro/:id/pix` e `:id/recibo` | `GET` | OK | 403 | 403 | OK | 403 | OK (Próprio) | `payment-documents.controller.ts:30-49` |
| `/api/financeiro/configuracao-pagamentos` | `GET/PUT` | `GET`+`PUT` | 403 | 403 | `GET` (403 `PUT`) | 403 | 403 | `payment-documents.controller.ts:14-23` |
| `/api/contratos/*` | `GET/POST/PUT/DELETE` | OK | OK | ⚠️ Permitido (`R09`) | ⚠️ Permitido (`R09`) | `GET` Vínculo / 403 escrita | 403 | Ignora `STORAGE_PATH` (`A08`); assinatura/parcelas sem atomicidade (`A13`); PDF pode inexistir (`A39`). |
| `/api/arquivos` / `paciente/:id` / `upload` / `DELETE` | `GET/POST/DELETE` | OK | OK | OK | 403 (⚠️ `R07` no menu) | OK (Vínculo) | `GET paciente/:id` Próprio | Sem validação de MIME/extensão (`A09`). |
| `/api/arquivos/download` | `GET` | OK | OK | OK | OK (lançamentos) | OK (Vínculo) | OK (Próprio) | Modelos de contrato e selfies sem percurso completo (`A40`). |
| `/api/relatorios/pacientes` e `atendimentos` | `GET` | OK | OK | OK | ⚠️ **BYPASS (`R03`)** | OK (Vínculo) | 403 | Exportação apenas CSV agregado, não XLSX/PDF (`A26`). |
| `/api/relatorios/financeiro` | `GET` | OK | 403 | 403 | OK | 403 | 403 | `jwt-auth.guard.ts:44` |
| `/api/ponto/bater`, `me`, `solicitar-ajuste` | `GET/POST` | OK | OK | OK | OK | OK | 403 | Corrida de duplicidade diária (`A22`). |
| `/api/ponto/admin/*` (8 rotas) | `GET/POST/PUT/DELETE` | OK | 403 | 403 | 403 | 403 | 403 | `ponto.controller.ts:120-125` |
| `/api/comunicacao/triagem` | `POST` | OK (`@Public`) | OK | OK | OK | OK | OK | `TriagemPublicaDto` com throttle. |
| `/api/comunicacao/integracoes/*` | `GET/POST` | OK | `status` (resumido) / 403 `qr,email` | `status` (resumido) / 403 `qr,email` | 403 | 403 | 403 | `comunicacao.controller.ts:28-33` |
| `/api/comunicacao/whatsapp/*`, `email`, `chatbot/*` | `GET/POST/DELETE` | OK | OK | OK | 403 | 403 | 403 | `chatbot/interagir` quebra na landingpage (`R05`). |
| `/api/chat/*` + `ChatGateway` (WS) | `GET/POST/PATCH/WS` | OK | OK | OK | OK | OK | 403 | Histórico limitado às 100 primeiras mensagens (`A29`); CORS wildcard no WS. |
| `/api/notificacoes/*` | `GET/POST/PUT` | OK | OK | OK | `GET/PUT` Próprio / 403 `POST` | `GET/PUT` Próprio / 403 `POST` | 403 | `notificacoes.controller.ts:12-33` |

---

## 4. Auditoria de Rotas Frontend (31 Rotas Next.js + Landingpage + Portal App)

| App / Rota | Perfil na Sidebar (`app-sidebar.tsx`) | Integração Backend | Status | Problemas Identificados |
|---|---|---|---|---|
| `frontend` `/login` | Público | `POST /auth/login` | `CONSISTENTE` (observado na evidência 29) | Sem redirect server-side se já autenticado. |
| `frontend` `/dashboard` | Todos internos | `/dashboard*` | `PARCIAL` | Legenda em % sendo corrigida no lote 3 (`A44`); `FINANCEIRO` recebe dados clínicos e alerta falso `/frequencia` (`R10`). |
| `frontend` `/agenda` | Todos exceto `FINANCEIRO` | `/agenda*`, `/profissionais`, `/salas`, `/pacientes`, `POST /financeiro` | `CRITICO` | Checkout pago chama `POST /financeiro` e dá **403** para `RECEPCAO`/clínicos (`R06`); `A10/A11/A12/A23` abertos. |
| `frontend` `/ponto` | Todos internos | `/ponto/*`, `/usuarios` | `PARCIAL` | Corrida diária (`A22`), espelho de ponto PDF ausente (Tarefa 08), VT sem idempotência (`A21`). |
| `frontend` `/pacientes` | Todos exceto `FINANCEIRO` | `/pacientes*`, `/contratos*` | `PARCIAL` | Paginação fixa em 20 em seletores (`A17`); gestão explícita de equipe multiprofissional ausente; `A18` sem remoção explícita. |
| `frontend` `/prontuarios` | Admin/Dir/Coord + 8 clínicos | `/prontuarios*`, `/plano-terapeutico*`, `/avaliacoes*`, `/frequencia*`, `/exercicios*`, `/ia/resumir-sessao` | `PARCIAL` | Offline sem isolamento de autor e com risco de duplicação (`A15/A16`); sem dossiê PDF (Tarefa 09); sem UI de edição `PUT /prontuarios/:id`. |
| `frontend` `/avaliacoes` | **Órfã (fora da sidebar)** | Wrapper de `<ProntuariosPage defaultTab="avaliacoes" />` | `PARCIAL` | M-CHAT/SNAP-IV incompletos (`A25`). |
| `frontend` `/frequencia` | **Órfã (fora da sidebar)** | Wrapper de `<ProntuariosPage defaultTab="frequencia" />` | `CRITICO` | Quebra com **403** para `RECEPCAO` e `FINANCEIRO` (`R08`); falta chamada rápida em lote (Tarefa 04). |
| `frontend` `/plano-terapeutico` | **Órfã (fora da sidebar)** | Wrapper de `<ProntuariosPage defaultTab="plano" />` | `PARCIAL` | Progresso transacional publicado (`A14`). |
| `frontend` `/profissionais` | Admin, Dir, Coord, Fin | `/profissionais*`, `/auth/me` | `PARCIAL` | Lote 3 adiciona `MEDICO` e filtra inativos (ainda não publicado). |
| `frontend` `/colaboradores` | Admin, Dir | `/usuarios*` | `PARCIAL` | Falta anexo de documentos RH (Tarefa 21). |
| `frontend` `/salas` | Admin, Dir, Coord, Rec | `/salas*`, `/profissionais` | `PARCIAL` | `RECEPCAO` pode excluir salas (`R09`); fuso UTC (`A23`). |
| `frontend` `/escolar` | Admin, Dir, Coord | `/escolar*`, `/pacientes` | `PARCIAL` | Clínicos têm acesso na API mas não veem no menu. |
| `frontend` `/lista-espera` | Admin, Dir, Coord, Rec | `/agenda/lista-espera*` | `PARCIAL` | Badge fixo removido no lote 3; falta sugestão automática no cancelamento (Tarefa 16). |
| `frontend` `/financeiro` | Admin, Dir, Fin | `/financeiro*`, `/usuarios`, `/profissionais` | `PARCIAL` | Caixa (`A20`) e repasses (`A21`) sem correção; cobranças/parcelas repetíveis (`A13`). |
| `frontend` `/contratos` | Admin, Dir, Fin, Coord | `/contratos*`, `/pacientes` | `PARCIAL` | `STORAGE_PATH` ignorado (`A08`), PDF pode não existir (`A39`), assinatura WhatsApp ausente (Tarefa 22). |
| `frontend` `/arquivos` | Admin, Dir, **Fin**, Coord | `/arquivos*`, `/pacientes` | `CRITICO` | **403 garantido para `FINANCEIRO`** (`R07`); sem filtro MIME (`A09`). |
| `frontend` `/relatorios` | Admin, Dir, Coord | `/relatorios/*` | `PARCIAL` | `COORDENADOR` recebe 403 em `/relatorios/financeiro`; `FINANCEIRO` não vê no menu; falta XLSX/PDF real (`A26`). |
| `frontend` `/comunicacao` | Admin, Dir, Coord, Rec | `/comunicacao/*` | `PARCIAL` | Sem cron de lembretes 24h (`A36`) e sem credenciais homologadas na VPS (`A43`). |
| `frontend` `/ia` | Admin/Dir/Coord + 8 clínicos | `/ia/*`, `/pacientes` | `NAO_VALIDADO` | Sem `GEMINI_API_KEY` na VPS (`A43`). |
| `frontend` `/configuracoes` | Admin, Dir | `/financeiro/configuracao-pagamentos` | `CONSISTENTE` (config. pagamentos) | Demais cards são informativos estáticos. |
| `frontend` `/perfil` | Todos internos (header) | `/auth/me`, `/usuarios/:id*`, `/financeiro/meus-contracheques` | `PARCIAL` | Precisa E2E por perfil. |
| `frontend` `/portal/*` (8 rotas) | `PAIS` | `/auth/login-responsavel`, `/pacientes/:id*`, `/prontuarios`, `/exercicios`, `/arquivos`, `/plano-terapeutico`, `/agenda`, `/financeiro/:id/(pix|recibo)` | `PARCIAL` | `Promise.all` derruba portal inteiro se 1 chamada falhar (`A33`); `userScalable: false` (`A37`); sem onboarding administrativo do responsável (`A41`); `POST /agenda` sem validação de campos (`R04`). |
| `landingpage` `/` | Público | `POST /comunicacao/chatbot/interagir` | `CRITICO` | Chatbot público retorna **401 Unauthorized** (`R05`). |
| `portal-app` (Vite) | Mobile `PAIS` | **Nenhuma** | `CRITICO` | 100% dados mockados localmente ("Olá, Família da Clara!") (`A42`). |

---

## 5. Situação do Lote 3 (Checkout Local Não Publicado)

Arquivos já modificados localmente aguardando build, teste em sandbox PostgreSQL e publicação:
- `apps/backend/prisma/schema.prisma` + 2 migrações (`20261208210000_medico_perfil` e `20261208210100_corrigir_perfil_clinico`) para perfil próprio `MEDICO`.
- `apps/frontend/src/components/layout/app-sidebar.tsx` (identidade real via `/auth/me`, inclusão de `MEDICO`, remoção do badge fixo `3` em Lista de Espera).
- `apps/frontend/src/components/pages/dashboard/charts.tsx` (contagem real sem `%`).
- `apps/frontend/src/components/pages/profissionais/profissional-modal.tsx` (opção `MEDICO` e senha inicial).

---

## 6. Próxima Ordem Recomendada para Fechar 100%

1. **Validar em sandbox com dependências e PostgreSQL ativos** (ou na VPS em `/root/conectar-audit-work/20261208`): executar `prisma migrate deploy`, `prisma generate`, `pnpm --filter backend build`, `pnpm --filter frontend build` e `node scripts/verify-routes-and-roles.cjs` + suítes `verify-*.cjs`.
2. **Publicar o Lote 3 + correções `R01–R12` e `A04/A08–A12/A15–A17/A22/A29/A33/A37`** na VPS com backup/rollback e repetir o reteste HTTPS para todos os 14 perfis.
3. **Executar os blocos restantes do `15-plano-aceite-100.md`**: caixa/repasses (`A20/A21`), entregas clínicas e PDFs/XLSX (`A24–A26`, Tarefas 03–09, 14–23), remoção da sessão `.wwebjs_auth` do Git (`A05`), lint/advisories (`A30/A31`) e homologação real de IA/SMTP/WhatsApp + teste de restauração de backup (`A38/A43`).

---

## 7. Correções Aplicadas Localmente (08/12/2026 — Aguardando Build/Validação Dinâmica)

> **Status de validação:** Código aplicado localmente e conferido estaticamente; **build e testes dinâmicos permanecem `NAO_VALIDADO`** porque o ambiente local não possui `node_modules` instalados (`pnpm install --no-frozen-lockfile` interrompido por reinício do ambiente) e não há credenciais SSH/API nesta sessão para executar no sandbox da VPS.

| Achados Corrigidos | Arquivos Alterados / Criados | Resumo Técnico |
|---|---|---|
| **R01, R02, R03, R04, R09, R11, R12** | `apps/backend/src/modules/auth/guards/jwt-auth.guard.ts`<br>`apps/backend/src/modules/auth/guards/clinical-scope.guard.ts`<br>`apps/backend/src/modules/auth/auth.controller.ts`<br>`apps/backend/src/modules/auth/auth.service.ts` | Bloqueio de `RECEPCAO`/não-clínicos em `/pacientes/:id/(prontuarios\|evolucao\|timeline)`; bloqueio de não-financeiro em `/pacientes/:id/financeiro`; bloqueio de `FINANCEIRO` em `/relatorios/(pacientes\|atendimentos)`; whitelist de campos para `PAIS` em `POST /agenda`; restrição de `DELETE` estruturais e modelos de contrato à gestão; bloqueio de escrita em `/materiais` para clínicos; suporte a `GET /auth/me` e check-in QR do próprio filho para `PAIS`. |
| **R05** | `apps/backend/src/modules/comunicacao/comunicacao.controller.ts` | `POST /comunicacao/chatbot/interagir` marcado como `@Public()` com `ThrottlerGuard` (`3/s`, `15/min`) e sanitização de tamanho de `phone`/`text`. |
| **R06, R11, A10, A11, A12** | `apps/backend/src/modules/agenda/agenda.controller.ts`<br>`apps/backend/src/modules/agenda/agenda.service.ts`<br>`apps/frontend/src/components/pages/agenda-page.tsx` | `PATCH /agenda/:id/status` agora executa status + frequência + lançamento financeiro (inclusive pago na recepção sem precisar de `POST /financeiro`) + status da sala em uma única `$transaction`; `update` valida conflitos de sala/profissional com valores efetivos; `criarRecorrente` valida todas as semanas e cria atomicamente; `checkinQrCode` usa `TOTEM_CHECKIN_TOKEN` em produção. |
| **R07, R08, R12** | `apps/frontend/src/components/layout/app-sidebar.tsx`<br>`apps/frontend/src/components/layout/auth-route-guard.tsx`<br>`apps/frontend/src/app/(app)/layout.tsx`<br>`apps/frontend/src/components/pages/relatorios-page.tsx`<br>`apps/frontend/src/components/pages/frequencia-page.tsx` | Menu `/arquivos` removido de `FINANCEIRO`; `/relatorios` filtrado por perfil; `/frequencia` ganhou visão operacional dedicada para `RECEPCAO` sem chamadas clínicas 403; `AuthRouteGuard` adicionado ao layout `(app)` validando sessão e perfil por rota. |
| **R10** | `apps/backend/src/modules/dashboard/dashboard.service.ts` | `FINANCEIRO` não recebe métricas clínicas/ocupação no `/dashboard`; alerta fixo de faltas substituído por consulta real de pacientes com ≥3 faltas em 30 dias (somente equipe assistencial/recepção); `DESPESA` exige `status: 'PAGO'`. |
| **A04** | `.env.example` | Removidos host real do Supabase e senha real `RamonDev123Conectar`, substituídos por placeholders seguros. |
| **A08, A09** | `apps/backend/src/modules/pacientes/pacientes.controller.ts`<br>`apps/backend/src/modules/contratos/contratos.controller.ts`<br>`apps/backend/src/modules/arquivos/arquivos.controller.ts`<br>`apps/backend/src/modules/ponto/ponto.service.ts` | Todos os uploads (fotos, contratos, modelos, selfies de ponto) respeitam `STORAGE_PATH` com criação automática de diretório e validação de `!file`; `arquivos/upload` ganhou allowlist de MIME + extensão. |
| **A15, A16** | `apps/frontend/src/lib/offline-sync.ts` | Rascunhos isolados por `userId` (`offline_prontuarios:${userId}`), mutex `syncInProgress` contra duplicação concorrente e merge seguro para não perder rascunhos criados durante o envio. |
| **A17** | `apps/backend/src/modules/pacientes/dto/listar-pacientes.dto.ts`<br>`apps/frontend/src/components/pages/{arquivos,contratos,escolar,ia}-page.tsx` | Limite máximo elevado para `500` no DTO e seletores de pacientes atualizados para `limit: 200`. |
| **A22, A29** | `apps/backend/src/modules/ponto/ponto.service.ts`<br>`apps/backend/src/modules/chat/chat.service.ts` | `baterPonto` protegido por transação com `pg_advisory_xact_lock` por usuário; histórico de chat busca as 100 mensagens mais recentes (`desc`) e inverte para ordem cronológica. |
| **A33, A37** | `apps/frontend/src/components/pages/portal-dashboard-page.tsx`<br>`apps/frontend/src/app/portal/layout.tsx` | Portal usa `Promise.allSettled` (falha parcial não derruba toda a tela) e `viewport` libera zoom (`userScalable: true`). |
| **Suite de Verificação** | `scripts/verify-routes-and-roles.cjs` | Criado script automatizado com 120+ asserções cobrindo todos os 14 perfis (`ADMINISTRADOR`, `DIRETOR`, `COORDENADOR`, `RECEPCAO`, `FINANCEIRO`, 8 clínicos incluindo `MEDICO`, e `PAIS`) sobre `JwtAuthGuard` + `ClinicalScopeGuard`, incluindo equipe do paciente, dossiê PDF, laudo PDF e meus repasses (`node --check` passou). |
| **Pacote Completo para Profissionais Clínicos (10 entregas)** | `apps/backend/prisma/schema.prisma`<br>`apps/backend/prisma/migrations/20261208220000_equipe_paciente_e_primeiro_acesso/migration.sql`<br>`apps/backend/src/modules/auth/clinical-access.ts`<br>`apps/backend/src/modules/pacientes/{pacientes.controller,pacientes.service}.ts`<br>`apps/backend/src/modules/laudos/{laudos.controller,laudos.service}.ts`<br>`apps/backend/src/modules/financeiro/{financeiro.controller,financeiro.service}.ts`<br>`apps/frontend/src/app/(app)/{laudos,materiais}/page.tsx`<br>`apps/frontend/src/components/pages/{laudos-page,materiais-page,perfil-page}.tsx`<br>`apps/frontend/src/components/pages/agenda/slot-details-modal.tsx`<br>`apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx`<br>`apps/frontend/src/components/pages/prontuarios/{paciente-profile-banner,tab-evolucoes,tab-avaliacoes}.tsx` | Implementados: senha mínima de **8 caracteres** + troca obrigatória no 1º acesso (`precisaTrocarSenha`); **Equipe Multiprofissional do Paciente** (`PacienteProfissional`); **Iniciar Atendimento & Abrir Prontuário / Encerrar Sessão** na agenda; **Editar própria evolução** (`PUT /prontuarios/:id`); **Central de Laudos & Pareceres** (`/laudos`) com PDF timbrado e registro profissional; **Dossiê Clínico Unificado em PDF**; escalas estruturadas **M-CHAT-R (TEA)**, **SNAP-IV (TDAH)**, **Triagem Fonoaudiológica** e **Anamnese Inicial**; **Biblioteca de Materiais** (`/materiais`); acesso no menu a `/arquivos` e `/escolar` para clínicos; e aba **Meus Repasses** no `/perfil`. |
