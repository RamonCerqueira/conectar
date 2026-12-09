# 06 — Mapeamento dos fluxos

183 operações HTTP catalogadas. Cada uma é uma unidade verificável, não uma declaração de funcionalidade completa. Mapeamento estático por AST; consumidores são candidatos por método e padrão de URL, sujeitos a colisões/destinos dinâmicos.

Frontend sem API, sockets e ações visuais constam no final e no anexo de eventos. Leituras autenticadas não foram disparadas indiscriminadamente: alguns GETs têm efeitos de escrita.

## HTTP-001 — GET /api/ — status

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-001 |
| module | health |
| functionality | GET /api/ — status |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/ |
| controller | HealthController.status — apps/backend/src/health.controller.ts:9 |
| service | Acesso direto no controller / auxiliar local |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | Sem acesso Prisma identificado / serviço externo |
| database_operations | N/A ou operação indireta não inferida |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | ; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/health.controller.ts:9 |
| status | CONSISTENTE |

## HTTP-002 — POST /api/agenda — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-002 |
| module | agenda |
| functionality | POST /api/agenda — create |
| entry_point | apps/frontend/src/components/pages/agenda-page.tsx:143 handleCreateAgendamento; apps/frontend/src/components/pages/portal-dashboard-page.tsx:171 handleScheduleSubmit |
| frontend_component | apps/frontend/src/components/pages/agenda-page.tsx; apps/frontend/src/components/pages/portal-dashboard-page.tsx |
| trigger_event | handleCreateAgendamento; handleScheduleSubmit |
| validation | Body: CreateAgendamentoDto |
| api_endpoint | POST /api/agenda |
| controller | AgendaController.create — apps/backend/src/modules/agenda/agenda.controller.ts:18 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:17 create; apps/backend/src/modules/agenda/agenda.service.ts:253 verificarConflito; apps/backend/src/modules/agenda/agenda.service.ts:266 verificarConflitoProfissional; apps/backend/src/modules/agenda/agenda.service.ts:281 criarRecorrente; apps/backend/src/modules/agenda/agenda.service.ts:336 includeRelacoes |
| business_rules | Regras e exceções no controller/service citados; 'Sala já ocupada neste horário'); ; 'Profissional já possui atendimento neste horário'); |
| database_tables | agendamentos |
| database_operations | agendamento.create, agendamento.findFirst |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:18 ; apps/backend/src/modules/agenda/agenda.service.ts:17 ; apps/backend/src/modules/agenda/agenda.service.ts:253 ; apps/backend/src/modules/agenda/agenda.service.ts:266 ; apps/backend/src/modules/agenda/agenda.service.ts:281 ; apps/backend/src/modules/agenda/agenda.service.ts:336 |
| status | NAO_VALIDADO |

## HTTP-003 — GET /api/agenda — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-003 |
| module | agenda |
| functionality | GET /api/agenda — findAll |
| entry_point | apps/frontend/src/components/pages/agenda-page.tsx:83 res |
| frontend_component | apps/frontend/src/components/pages/agenda-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/agenda |
| controller | AgendaController.findAll — apps/backend/src/modules/agenda/agenda.controller.ts:24 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:336 includeRelacoes; apps/backend/src/modules/agenda/agenda.service.ts:66 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos |
| database_operations | agendamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:24 ; apps/backend/src/modules/agenda/agenda.service.ts:66 ; apps/backend/src/modules/agenda/agenda.service.ts:336 |
| status | NAO_VALIDADO |

## HTTP-004 — GET /api/agenda/disponibilidade — verificarDisponibilidade

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-004 |
| module | agenda |
| functionality | GET /api/agenda/disponibilidade — verificarDisponibilidade |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/agenda/disponibilidade |
| controller | AgendaController.verificarDisponibilidade — apps/backend/src/modules/agenda/agenda.controller.ts:30 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:202 verificarDisponibilidade |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos |
| database_operations | agendamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:30 ; apps/backend/src/modules/agenda/agenda.service.ts:202 |
| status | NAO_VALIDADO |

## HTTP-005 — PUT /api/agenda/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-005 |
| module | agenda |
| functionality | PUT /api/agenda/:id — update |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: UpdateAgendamentoDto |
| api_endpoint | PUT /api/agenda/:id |
| controller | AgendaController.update — apps/backend/src/modules/agenda/agenda.controller.ts:36 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:253 verificarConflito; apps/backend/src/modules/agenda/agenda.service.ts:266 verificarConflitoProfissional; apps/backend/src/modules/agenda/agenda.service.ts:336 includeRelacoes; apps/backend/src/modules/agenda/agenda.service.ts:87 findOne; apps/backend/src/modules/agenda/agenda.service.ts:96 update |
| business_rules | Regras e exceções no controller/service citados; 'Agendamento não encontrado'); ; 'Sala já ocupada neste horário'); ; 'Profissional já possui atendimento neste horário'); |
| database_tables | agendamentos |
| database_operations | agendamento.findFirst, agendamento.findUnique, agendamento.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:36 ; apps/backend/src/modules/agenda/agenda.service.ts:96 ; apps/backend/src/modules/agenda/agenda.service.ts:87 ; apps/backend/src/modules/agenda/agenda.service.ts:336 ; apps/backend/src/modules/agenda/agenda.service.ts:253 ; apps/backend/src/modules/agenda/agenda.service.ts:266 |
| status | NAO_VALIDADO |

## HTTP-006 — PATCH /api/agenda/:id/status — updateStatus

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-006 |
| module | agenda |
| functionality | PATCH /api/agenda/:id/status — updateStatus |
| entry_point | apps/frontend/src/components/pages/agenda-page.tsx:171 handleStatusChange; apps/frontend/src/components/pages/agenda-page.tsx:184 handleConfirmPendente; apps/frontend/src/components/pages/agenda-page.tsx:218 handleConfirmPago; apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:57 handleConfirmAttendance |
| frontend_component | apps/frontend/src/components/pages/agenda-page.tsx; apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx |
| trigger_event | handleConfirmAttendance; handleConfirmPago; handleConfirmPendente; handleStatusChange |
| validation | Body: { status: string; justificativa?: string } |
| api_endpoint | PATCH /api/agenda/:id/status |
| controller | AgendaController.updateStatus — apps/backend/src/modules/agenda/agenda.controller.ts:45 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:121 updateStatus; apps/backend/src/modules/agenda/agenda.service.ts:336 includeRelacoes; apps/backend/src/modules/agenda/agenda.service.ts:87 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Agendamento não encontrado'); |
| database_tables | agendamentos, frequencias, lancamentos, pacientes, salas |
| database_operations | agendamento.findUnique, agendamento.update, frequencia.upsert, lancamento.create, lancamento.findFirst, paciente.findUnique, sala.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | agendamentos, frequencias, lancamentos, pacientes, salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:45 ; apps/backend/src/modules/agenda/agenda.service.ts:121 ; apps/backend/src/modules/agenda/agenda.service.ts:87 ; apps/backend/src/modules/agenda/agenda.service.ts:336 |
| status | NAO_VALIDADO |

## HTTP-007 — POST /api/agenda/checkin-qrcode — checkinQrCode

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-007 |
| module | agenda |
| functionality | POST /api/agenda/checkin-qrcode — checkinQrCode |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: { pacienteId: string; token: string } |
| api_endpoint | POST /api/agenda/checkin-qrcode |
| controller | AgendaController.checkinQrCode — apps/backend/src/modules/agenda/agenda.controller.ts:54 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:121 updateStatus; apps/backend/src/modules/agenda/agenda.service.ts:306 checkinQrCode; apps/backend/src/modules/agenda/agenda.service.ts:336 includeRelacoes; apps/backend/src/modules/agenda/agenda.service.ts:87 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Token de check-in inválido ou expirado.'); ; 'Nenhum agendamento ativo encontrado para hoje. Fale com a recepção.'); ; 'Agendamento não encontrado'); |
| database_tables | agendamentos, frequencias, lancamentos, pacientes, salas |
| database_operations | agendamento.findFirst, agendamento.findUnique, agendamento.update, frequencia.upsert, lancamento.create, lancamento.findFirst, paciente.findUnique, sala.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | agendamentos, frequencias, lancamentos, pacientes, salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:54 ; apps/backend/src/modules/agenda/agenda.service.ts:306 ; apps/backend/src/modules/agenda/agenda.service.ts:121 ; apps/backend/src/modules/agenda/agenda.service.ts:87 ; apps/backend/src/modules/agenda/agenda.service.ts:336 |
| status | NAO_VALIDADO |

## HTTP-008 — DELETE /api/agenda/:id — remove

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-008 |
| module | agenda |
| functionality | DELETE /api/agenda/:id — remove |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/agenda/:id |
| controller | AgendaController.remove — apps/backend/src/modules/agenda/agenda.controller.ts:62 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:121 updateStatus; apps/backend/src/modules/agenda/agenda.service.ts:198 cancelar; apps/backend/src/modules/agenda/agenda.service.ts:336 includeRelacoes; apps/backend/src/modules/agenda/agenda.service.ts:87 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Agendamento não encontrado'); |
| database_tables | agendamentos, frequencias, lancamentos, pacientes, salas |
| database_operations | agendamento.findUnique, agendamento.update, frequencia.upsert, lancamento.create, lancamento.findFirst, paciente.findUnique, sala.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | agendamentos, frequencias, lancamentos, pacientes, salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:62 ; apps/backend/src/modules/agenda/agenda.service.ts:198 ; apps/backend/src/modules/agenda/agenda.service.ts:121 ; apps/backend/src/modules/agenda/agenda.service.ts:87 ; apps/backend/src/modules/agenda/agenda.service.ts:336 |
| status | NAO_VALIDADO |

## HTTP-009 — GET /api/agenda/lista-espera — getListaEspera

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-009 |
| module | agenda |
| functionality | GET /api/agenda/lista-espera — getListaEspera |
| entry_point | apps/frontend/src/components/pages/agenda-page.tsx:63 [profsRes, waitRes]; apps/frontend/src/components/pages/lista-espera-page.tsx:30 {data} |
| frontend_component | apps/frontend/src/components/pages/agenda-page.tsx; apps/frontend/src/components/pages/lista-espera-page.tsx |
| trigger_event | [profsRes, waitRes]; {data} |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/agenda/lista-espera |
| controller | AgendaController.getListaEspera — apps/backend/src/modules/agenda/agenda.controller.ts:70 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:215 getListaEspera |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lista_espera |
| database_operations | listaEspera.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lista_espera; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:70 ; apps/backend/src/modules/agenda/agenda.service.ts:215 |
| status | NAO_VALIDADO |

## HTTP-010 — POST /api/agenda/lista-espera — addListaEspera

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-010 |
| module | agenda |
| functionality | POST /api/agenda/lista-espera — addListaEspera |
| entry_point | apps/frontend/src/components/pages/lista-espera-page.tsx:40 {data} |
| frontend_component | apps/frontend/src/components/pages/lista-espera-page.tsx |
| trigger_event | {data} |
| validation | Body: CreateListaEsperaDto |
| api_endpoint | POST /api/agenda/lista-espera |
| controller | AgendaController.addListaEspera — apps/backend/src/modules/agenda/agenda.controller.ts:76 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:226 addListaEspera |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lista_espera |
| database_operations | listaEspera.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | lista_espera; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:76 ; apps/backend/src/modules/agenda/agenda.service.ts:226 |
| status | NAO_VALIDADO |

## HTTP-011 — GET /api/agenda/:id — findOne

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-011 |
| module | agenda |
| functionality | GET /api/agenda/:id — findOne |
| entry_point | apps/frontend/src/components/pages/agenda-page.tsx:63 [profsRes, waitRes]; apps/frontend/src/components/pages/lista-espera-page.tsx:30 {data} |
| frontend_component | apps/frontend/src/components/pages/agenda-page.tsx; apps/frontend/src/components/pages/lista-espera-page.tsx |
| trigger_event | [profsRes, waitRes]; {data} |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/agenda/:id |
| controller | AgendaController.findOne — apps/backend/src/modules/agenda/agenda.controller.ts:82 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:336 includeRelacoes; apps/backend/src/modules/agenda/agenda.service.ts:87 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Agendamento não encontrado'); |
| database_tables | agendamentos |
| database_operations | agendamento.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:82 ; apps/backend/src/modules/agenda/agenda.service.ts:87 ; apps/backend/src/modules/agenda/agenda.service.ts:336 |
| status | NAO_VALIDADO |

## HTTP-012 — DELETE /api/agenda/lista-espera/:id — concluirListaEspera

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-012 |
| module | agenda |
| functionality | DELETE /api/agenda/lista-espera/:id — concluirListaEspera |
| entry_point | apps/frontend/src/components/pages/lista-espera-page.tsx:45 handleRemove |
| frontend_component | apps/frontend/src/components/pages/lista-espera-page.tsx |
| trigger_event | handleRemove |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/agenda/lista-espera/:id |
| controller | AgendaController.concluirListaEspera — apps/backend/src/modules/agenda/agenda.controller.ts:88 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:222 concluirListaEspera |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lista_espera |
| database_operations | listaEspera.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | lista_espera; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:88 ; apps/backend/src/modules/agenda/agenda.service.ts:222 |
| status | NAO_VALIDADO |

## HTTP-013 — GET /api/agenda/bloqueios/:profissionalId — getBloqueios

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-013 |
| module | agenda |
| functionality | GET /api/agenda/bloqueios/:profissionalId — getBloqueios |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/agenda/bloqueios/:profissionalId |
| controller | AgendaController.getBloqueios — apps/backend/src/modules/agenda/agenda.controller.ts:92 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:231 getBloqueios |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | bloqueios_agenda |
| database_operations | bloqueioAgenda.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | bloqueios_agenda; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:92 ; apps/backend/src/modules/agenda/agenda.service.ts:231 |
| status | NAO_VALIDADO |

## HTTP-014 — POST /api/agenda/bloqueios — createBloqueio

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-014 |
| module | agenda |
| functionality | POST /api/agenda/bloqueios — createBloqueio |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/agenda/bloqueios |
| controller | AgendaController.createBloqueio — apps/backend/src/modules/agenda/agenda.controller.ts:98 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:238 createBloqueio |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | bloqueios_agenda |
| database_operations | bloqueioAgenda.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | bloqueios_agenda; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:98 ; apps/backend/src/modules/agenda/agenda.service.ts:238 |
| status | NAO_VALIDADO |

## HTTP-015 — DELETE /api/agenda/bloqueios/:id — removeBloqueio

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-015 |
| module | agenda |
| functionality | DELETE /api/agenda/bloqueios/:id — removeBloqueio |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/agenda/bloqueios/:id |
| controller | AgendaController.removeBloqueio — apps/backend/src/modules/agenda/agenda.controller.ts:104 |
| service | apps/backend/src/modules/agenda/agenda.service.ts:248 removeBloqueio |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | bloqueios_agenda |
| database_operations | bloqueioAgenda.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | bloqueios_agenda; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/agenda/agenda.controller.ts:104 ; apps/backend/src/modules/agenda/agenda.service.ts:248 |
| status | NAO_VALIDADO |

## HTTP-016 — GET /api/arquivos — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-016 |
| module | arquivos |
| functionality | GET /api/arquivos — findAll |
| entry_point | apps/frontend/src/components/pages/arquivos-page.tsx:47 [resArquivos, resPacientes] |
| frontend_component | apps/frontend/src/components/pages/arquivos-page.tsx |
| trigger_event | [resArquivos, resPacientes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/arquivos |
| controller | ArquivosController.findAll — apps/backend/src/modules/arquivos/arquivos.controller.ts:30 |
| service | apps/backend/src/modules/arquivos/arquivos.service.ts:8 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | arquivos |
| database_operations | arquivo.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | arquivos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/arquivos/arquivos.controller.ts:30 ; apps/backend/src/modules/arquivos/arquivos.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-017 — GET /api/arquivos/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-017 |
| module | arquivos |
| functionality | GET /api/arquivos/paciente/:id — findByPaciente |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:107 [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx |
| trigger_event | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/arquivos/paciente/:id |
| controller | ArquivosController.findByPaciente — apps/backend/src/modules/arquivos/arquivos.controller.ts:35 |
| service | apps/backend/src/modules/arquivos/arquivos.service.ts:17 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | arquivos |
| database_operations | arquivo.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | arquivos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/arquivos/arquivos.controller.ts:35 ; apps/backend/src/modules/arquivos/arquivos.service.ts:17 |
| status | NAO_VALIDADO |

## HTTP-018 — POST /api/arquivos/upload — uploadFile

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-018 |
| module | arquivos |
| functionality | POST /api/arquivos/upload — uploadFile |
| entry_point | apps/frontend/src/components/pages/arquivos-page.tsx:101 handleUploadSubmit; apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:129 response |
| frontend_component | apps/frontend/src/components/pages/arquivos-page.tsx; apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx |
| trigger_event | handleUploadSubmit; response |
| validation | Body: any |
| api_endpoint | POST /api/arquivos/upload |
| controller | ArquivosController.uploadFile — apps/backend/src/modules/arquivos/arquivos.controller.ts:40 |
| service | apps/backend/src/modules/arquivos/arquivos.service.ts:27 create |
| business_rules | Regras e exceções no controller/service citados; 'Nenhum arquivo enviado.'); |
| database_tables | arquivos |
| database_operations | arquivo.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | arquivos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/arquivos/arquivos.controller.ts:40 ; apps/backend/src/modules/arquivos/arquivos.service.ts:27 |
| status | NAO_VALIDADO |

## HTTP-019 — DELETE /api/arquivos/:id — delete

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-019 |
| module | arquivos |
| functionality | DELETE /api/arquivos/:id — delete |
| entry_point | apps/frontend/src/components/pages/arquivos-page.tsx:129 handleDelete |
| frontend_component | apps/frontend/src/components/pages/arquivos-page.tsx |
| trigger_event | handleDelete |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/arquivos/:id |
| controller | ArquivosController.delete — apps/backend/src/modules/arquivos/arquivos.controller.ts:75 |
| service | apps/backend/src/modules/arquivos/arquivos.service.ts:36 delete |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | arquivos |
| database_operations | arquivo.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | arquivos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/arquivos/arquivos.controller.ts:75 ; apps/backend/src/modules/arquivos/arquivos.service.ts:36 |
| status | NAO_VALIDADO |

## HTTP-020 — GET /api/arquivos/download — download

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-020 |
| module | arquivos |
| functionality | GET /api/arquivos/download — download |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/arquivos/download |
| controller | PrivateStorageController.download — apps/backend/src/modules/arquivos/private-storage.controller.ts:10 |
| service | Acesso direto no controller / auxiliar local |
| business_rules | Regras e exceções no controller/service citados; ); ; 'Arquivo não encontrado.'); } ; ); ; ); ; 'Este documento não pertence à sua família.'); ; ); |
| database_tables | arquivos, contratos, exercicios_casa, lancamentos, laudos, responsaveis |
| database_operations | arquivo.findFirst, contrato.findFirst, exercicioCasa.findFirst, lancamento.findFirst, laudo.findFirst, responsavel.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | arquivos, contratos, exercicios_casa, lancamentos, laudos, responsaveis; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/arquivos/private-storage.controller.ts:10 |
| status | NAO_VALIDADO |

## HTTP-021 — GET /api/audit — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-021 |
| module | audit |
| functionality | GET /api/audit — findAll |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/audit |
| controller | AuditController.findAll — apps/backend/src/modules/audit/audit.controller.ts:11 |
| service | apps/backend/src/modules/audit/audit.service.ts:8 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | audit_logs |
| database_operations | auditLog.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | audit_logs; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/audit/audit.controller.ts:11 ; apps/backend/src/modules/audit/audit.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-022 — GET /api/audit/usuario/:usuarioId — findByUsuario

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-022 |
| module | audit |
| functionality | GET /api/audit/usuario/:usuarioId — findByUsuario |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/audit/usuario/:usuarioId |
| controller | AuditController.findByUsuario — apps/backend/src/modules/audit/audit.controller.ts:16 |
| service | apps/backend/src/modules/audit/audit.service.ts:15 findByUsuario |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | audit_logs |
| database_operations | auditLog.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | audit_logs; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/audit/audit.controller.ts:16 ; apps/backend/src/modules/audit/audit.service.ts:15 |
| status | NAO_VALIDADO |

## HTTP-023 — POST /api/audit — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-023 |
| module | audit |
| functionality | POST /api/audit — create |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/audit |
| controller | AuditController.create — apps/backend/src/modules/audit/audit.controller.ts:21 |
| service | apps/backend/src/modules/audit/audit.service.ts:22 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | audit_logs |
| database_operations | auditLog.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | audit_logs; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/audit/audit.controller.ts:21 ; apps/backend/src/modules/audit/audit.service.ts:22 |
| status | NAO_VALIDADO |

## HTTP-024 — POST /api/auth/login — login

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-024 |
| module | auth |
| functionality | POST /api/auth/login — login |
| entry_point | apps/frontend/src/components/pages/login-page.tsx:37 res |
| frontend_component | apps/frontend/src/components/pages/login-page.tsx |
| trigger_event | res |
| validation | Body: LoginDto |
| api_endpoint | POST /api/auth/login |
| controller | AuthController.login — apps/backend/src/modules/auth/auth.controller.ts:25 |
| service | apps/backend/src/modules/auth/auth.service.ts:160 generateTokens; apps/backend/src/modules/auth/auth.service.ts:21 login |
| business_rules | Regras e exceções no controller/service citados; 'Credenciais inválidas'); ; 'Credenciais inválidas'); |
| database_tables | refresh_tokens, usuarios |
| database_operations | refreshToken.create, usuario.findUnique, usuario.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | refresh_tokens, usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/auth/auth.controller.ts:25 ; apps/backend/src/modules/auth/auth.service.ts:21 ; apps/backend/src/modules/auth/auth.service.ts:160 |
| status | NAO_VALIDADO |

## HTTP-025 — POST /api/auth/login-responsavel — loginResponsavel

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-025 |
| module | auth |
| functionality | POST /api/auth/login-responsavel — loginResponsavel |
| entry_point | apps/frontend/src/components/pages/portal-login-page.tsx:29 res |
| frontend_component | apps/frontend/src/components/pages/portal-login-page.tsx |
| trigger_event | res |
| validation | Body: LoginDto |
| api_endpoint | POST /api/auth/login-responsavel |
| controller | AuthController.loginResponsavel — apps/backend/src/modules/auth/auth.controller.ts:49 |
| service | apps/backend/src/modules/auth/auth.service.ts:160 generateTokens; apps/backend/src/modules/auth/auth.service.ts:57 loginResponsavel |
| business_rules | Regras e exceções no controller/service citados; 'Credenciais de portal inválidas'); ; 'Credenciais de portal inválidas'); |
| database_tables | refresh_tokens, responsaveis |
| database_operations | refreshToken.create, responsavel.findFirst |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | refresh_tokens, responsaveis; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/auth/auth.controller.ts:49 ; apps/backend/src/modules/auth/auth.service.ts:57 ; apps/backend/src/modules/auth/auth.service.ts:160 |
| status | NAO_VALIDADO |

## HTTP-026 — POST /api/auth/refresh — refresh

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-026 |
| module | auth |
| functionality | POST /api/auth/refresh — refresh |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/auth/refresh |
| controller | AuthController.refresh — apps/backend/src/modules/auth/auth.controller.ts:72 |
| service | apps/backend/src/modules/auth/auth.service.ts:160 generateTokens; apps/backend/src/modules/auth/auth.service.ts:87 refreshTokens |
| business_rules | Regras e exceções no controller/service citados; 'Refresh token não encontrado'); ; 'Token expirado ou inválido'); ; 'Token inválido'); |
| database_tables | refresh_tokens |
| database_operations | refreshToken.create, refreshToken.delete, refreshToken.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | refresh_tokens; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/auth/auth.controller.ts:72 ; apps/backend/src/modules/auth/auth.service.ts:87 ; apps/backend/src/modules/auth/auth.service.ts:160 |
| status | NAO_VALIDADO |

## HTTP-027 — POST /api/auth/logout — logout

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-027 |
| module | auth |
| functionality | POST /api/auth/logout — logout |
| entry_point | apps/frontend/src/components/layout/app-header.tsx:104 handleLogout; apps/frontend/src/components/pages/portal-dashboard-page.tsx:127 handleLogout |
| frontend_component | apps/frontend/src/components/layout/app-header.tsx; apps/frontend/src/components/pages/portal-dashboard-page.tsx |
| trigger_event | handleLogout |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/auth/logout |
| controller | AuthController.logout — apps/backend/src/modules/auth/auth.controller.ts:96 |
| service | apps/backend/src/modules/auth/auth.service.ts:121 logout |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | audit_logs, usuarios |
| database_operations | auditLog.create, usuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | audit_logs, usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/auth/auth.controller.ts:96 ; apps/backend/src/modules/auth/auth.service.ts:121 |
| status | NAO_VALIDADO |

## HTTP-028 — GET /api/auth/me — me

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-028 |
| module | auth |
| functionality | GET /api/auth/me — me |
| entry_point | apps/frontend/src/components/chat/chat-floating-dock.tsx:129 ChatFloatingDock; apps/frontend/src/components/layout/app-header.tsx:78 AppHeader; apps/frontend/src/components/pages/perfil-page.tsx:37 res; apps/frontend/src/components/payment-settings.tsx:10 PaymentSettings |
| frontend_component | apps/frontend/src/components/chat/chat-floating-dock.tsx; apps/frontend/src/components/layout/app-header.tsx; apps/frontend/src/components/pages/perfil-page.tsx; apps/frontend/src/components/payment-settings.tsx |
| trigger_event | AppHeader; ChatFloatingDock; PaymentSettings; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/auth/me |
| controller | AuthController.me — apps/backend/src/modules/auth/auth.controller.ts:118 |
| service | apps/backend/src/modules/auth/auth.service.ts:144 getProfile |
| business_rules | Regras e exceções no controller/service citados; 'Usuário não encontrado'); |
| database_tables | usuarios |
| database_operations | usuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/auth/auth.controller.ts:118 ; apps/backend/src/modules/auth/auth.service.ts:144 |
| status | NAO_VALIDADO |

## HTTP-029 — GET /api/avaliacoes/tipos — findTipos

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-029 |
| module | avaliacoes |
| functionality | GET /api/avaliacoes/tipos — findTipos |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/avaliacoes/tipos |
| controller | AvaliacoesController.findTipos — apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:7 |
| service | apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:22 findTipos |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | tipos_avaliacao |
| database_operations | tipoAvaliacao.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | tipos_avaliacao; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:7 ; apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:22 |
| status | NAO_VALIDADO |

## HTTP-030 — POST /api/avaliacoes/tipos — createTipo

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-030 |
| module | avaliacoes |
| functionality | POST /api/avaliacoes/tipos — createTipo |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/avaliacoes/tipos |
| controller | AvaliacoesController.createTipo — apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:8 |
| service | apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:23 createTipo |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | tipos_avaliacao |
| database_operations | tipoAvaliacao.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | tipos_avaliacao; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:8 ; apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:23 |
| status | NAO_VALIDADO |

## HTTP-031 — GET /api/avaliacoes/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-031 |
| module | avaliacoes |
| functionality | GET /api/avaliacoes/paciente/:id — findByPaciente |
| entry_point | apps/frontend/src/components/pages/prontuarios-page.tsx:143 res |
| frontend_component | apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/avaliacoes/paciente/:id |
| controller | AvaliacoesController.findByPaciente — apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:9 |
| service | apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:6 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | avaliacoes |
| database_operations | avaliacao.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | avaliacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:9 ; apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:6 |
| status | NAO_VALIDADO |

## HTTP-032 — POST /api/avaliacoes — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-032 |
| module | avaliacoes |
| functionality | POST /api/avaliacoes — create |
| entry_point | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:51 response |
| frontend_component | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx |
| trigger_event | response |
| validation | Body: any |
| api_endpoint | POST /api/avaliacoes |
| controller | AvaliacoesController.create — apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:10 |
| service | apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:7 create |
| business_rules | Regras e exceções no controller/service citados; 'Vincule o usuário a um profissional para registrar uma avaliação.'); ; 'Selecione o paciente e o tipo de avaliação.'); |
| database_tables | avaliacoes, profissionais, tipos_avaliacao |
| database_operations | avaliacao.create, profissional.findUnique, tipoAvaliacao.create, tipoAvaliacao.findFirst |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | avaliacoes, profissionais, tipos_avaliacao; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts:10 ; apps/backend/src/modules/avaliacoes/avaliacoes.service.ts:7 |
| status | NAO_VALIDADO |

## HTTP-033 — GET /api/chat/contatos — getContatos

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-033 |
| module | chat |
| functionality | GET /api/chat/contatos — getContatos |
| entry_point | apps/frontend/src/components/chat/chat-floating-dock.tsx:198 res |
| frontend_component | apps/frontend/src/components/chat/chat-floating-dock.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/chat/contatos |
| controller | ChatController.getContatos — apps/backend/src/modules/chat/chat.controller.ts:24 |
| service | apps/backend/src/modules/chat/chat.service.ts:14 getContatosChat |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | mensagens_chat_interno, usuarios |
| database_operations | mensagemChatInterno.groupBy, usuario.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | mensagens_chat_interno, usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/chat/chat.controller.ts:24 ; apps/backend/src/modules/chat/chat.service.ts:14 |
| status | NAO_VALIDADO |

## HTTP-034 — GET /api/chat/mensagens/:outroUsuarioId — getHistorico

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-034 |
| module | chat |
| functionality | GET /api/chat/mensagens/:outroUsuarioId — getHistorico |
| entry_point | apps/frontend/src/components/chat/chat-floating-dock.tsx:214 res |
| frontend_component | apps/frontend/src/components/chat/chat-floating-dock.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/chat/mensagens/:outroUsuarioId |
| controller | ChatController.getHistorico — apps/backend/src/modules/chat/chat.controller.ts:30 |
| service | apps/backend/src/modules/chat/chat.service.ts:97 getHistoricoMensagens |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | mensagens_chat_interno |
| database_operations | mensagemChatInterno.findMany, mensagemChatInterno.updateMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | mensagens_chat_interno; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/chat/chat.controller.ts:30 ; apps/backend/src/modules/chat/chat.service.ts:97 |
| status | NAO_VALIDADO |

## HTTP-035 — POST /api/chat/mensagens — enviarMensagem

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-035 |
| module | chat |
| functionality | POST /api/chat/mensagens — enviarMensagem |
| entry_point | apps/frontend/src/components/chat/chat-floating-dock.tsx:299 res |
| frontend_component | apps/frontend/src/components/chat/chat-floating-dock.tsx |
| trigger_event | res |
| validation | Body: { destinatarioId: string; conteudo: string } |
| api_endpoint | POST /api/chat/mensagens |
| controller | ChatController.enviarMensagem — apps/backend/src/modules/chat/chat.controller.ts:39 |
| service | apps/backend/src/modules/chat/chat.service.ts:129 enviarMensagem |
| business_rules | Regras e exceções no controller/service citados; 'Conteúdo da mensagem não pode ser vazio'); |
| database_tables | mensagens_chat_interno |
| database_operations | mensagemChatInterno.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | mensagens_chat_interno; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/chat/chat.controller.ts:39 ; apps/backend/src/modules/chat/chat.service.ts:129 |
| status | NAO_VALIDADO |

## HTTP-036 — PATCH /api/chat/ler/:outroUsuarioId — marcarComoLidas

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-036 |
| module | chat |
| functionality | PATCH /api/chat/ler/:outroUsuarioId — marcarComoLidas |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | PATCH /api/chat/ler/:outroUsuarioId |
| controller | ChatController.marcarComoLidas — apps/backend/src/modules/chat/chat.controller.ts:54 |
| service | apps/backend/src/modules/chat/chat.service.ts:159 marcarComoLidas |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | mensagens_chat_interno |
| database_operations | mensagemChatInterno.updateMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | mensagens_chat_interno; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/chat/chat.controller.ts:54 ; apps/backend/src/modules/chat/chat.service.ts:159 |
| status | NAO_VALIDADO |

## HTTP-037 — GET /api/chat/nao-lidas — getTotalNaoLidas

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-037 |
| module | chat |
| functionality | GET /api/chat/nao-lidas — getTotalNaoLidas |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/chat/nao-lidas |
| controller | ChatController.getTotalNaoLidas — apps/backend/src/modules/chat/chat.controller.ts:63 |
| service | apps/backend/src/modules/chat/chat.service.ts:177 getTotalNaoLidas |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | mensagens_chat_interno |
| database_operations | mensagemChatInterno.count |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | mensagens_chat_interno; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/chat/chat.controller.ts:63 ; apps/backend/src/modules/chat/chat.service.ts:177 |
| status | NAO_VALIDADO |

## HTTP-038 — POST /api/comunicacao/triagem — receberTriagem

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-038 |
| module | comunicacao |
| functionality | POST /api/comunicacao/triagem — receberTriagem |
| entry_point | apps/landingpage/src/app/page.tsx:79 response |
| frontend_component | apps/landingpage/src/app/page.tsx |
| trigger_event | response |
| validation | Body: TriagemPublicaDto |
| api_endpoint | POST /api/comunicacao/triagem |
| controller | ComunicacaoController.receberTriagem — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:16 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:108 createOrUpdateLead |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | triagem_leads |
| database_operations | triagemLead.create, triagemLead.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | triagem_leads; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:16 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:108 |
| status | NAO_VALIDADO |

## HTTP-039 — GET /api/comunicacao/integracoes/status — getIntegrations

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-039 |
| module | comunicacao |
| functionality | GET /api/comunicacao/integracoes/status — getIntegrations |
| entry_point | apps/frontend/src/components/payment-settings.tsx:9 loadStatus |
| frontend_component | apps/frontend/src/components/payment-settings.tsx |
| trigger_event | loadStatus |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/comunicacao/integracoes/status |
| controller | ComunicacaoController.getIntegrations — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:28 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:22 integrationStatus |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | Sem acesso Prisma identificado / serviço externo |
| database_operations | N/A ou operação indireta não inferida |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | ; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:28 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:22 |
| status | NAO_VALIDADO |

## HTTP-040 — GET /api/comunicacao/integracoes/qr — whatsappQr

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-040 |
| module | comunicacao |
| functionality | GET /api/comunicacao/integracoes/qr — whatsappQr |
| entry_point | apps/frontend/src/components/payment-settings.tsx:11 PaymentSettings |
| frontend_component | apps/frontend/src/components/payment-settings.tsx |
| trigger_event | PaymentSettings |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/comunicacao/integracoes/qr |
| controller | ComunicacaoController.whatsappQr — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:30 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:22 integrationStatus |
| business_rules | Regras e exceções no controller/service citados; );const status=await this.comunicacaoService.integrationStatus(true);return {qrCode:status.whatsapp.qrCode ? await QRCode.toDataURL(status.whatsapp.qrCode) : null};} |
| database_tables | Sem acesso Prisma identificado / serviço externo |
| database_operations | N/A ou operação indireta não inferida |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | ; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:30 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:22 |
| status | NAO_VALIDADO |

## HTTP-041 — POST /api/comunicacao/integracoes/verificar-email — verifyEmail

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-041 |
| module | comunicacao |
| functionality | POST /api/comunicacao/integracoes/verificar-email — verifyEmail |
| entry_point | apps/frontend/src/components/payment-settings.tsx:13 PaymentSettings |
| frontend_component | apps/frontend/src/components/payment-settings.tsx |
| trigger_event | PaymentSettings |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/comunicacao/integracoes/verificar-email |
| controller | ComunicacaoController.verifyEmail — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:32 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:16 smtp; apps/backend/src/modules/comunicacao/comunicacao.service.ts:27 verifyEmail |
| business_rules | Regras e exceções no controller/service citados; );return this.comunicacaoService.verifyEmail();} ; 'Não foi possível autenticar no servidor SMTP.');}finally{transport.close();}} ; 'E-mail não configurado. Configure SMTP_HOST, SMTP_USER, SMTP_PASS e SMTP_FROM no servidor.'); |
| database_tables | Sem acesso Prisma identificado / serviço externo |
| database_operations | N/A ou operação indireta não inferida |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | ; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:32 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:27 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:16 |
| status | NAO_VALIDADO |

## HTTP-042 — GET /api/comunicacao/whatsapp/fila — getWhatsAppQueue

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-042 |
| module | comunicacao |
| functionality | GET /api/comunicacao/whatsapp/fila — getWhatsAppQueue |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:85 res |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/comunicacao/whatsapp/fila |
| controller | ComunicacaoController.getWhatsAppQueue — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:34 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:49 getWhatsAppQueue |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | mensagem_fila |
| database_operations | mensagemFila.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | mensagem_fila; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:34 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:49 |
| status | NAO_VALIDADO |

## HTTP-043 — POST /api/comunicacao/email — sendEmail

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-043 |
| module | comunicacao |
| functionality | POST /api/comunicacao/email — sendEmail |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:146 handleSendMessage |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | handleSendMessage |
| validation | Body: { to: string; subject: string; content: string } |
| api_endpoint | POST /api/comunicacao/email |
| controller | ComunicacaoController.sendEmail — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:40 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:16 smtp; apps/backend/src/modules/comunicacao/comunicacao.service.ts:28 sendEmail |
| business_rules | Regras e exceções no controller/service citados; 'Destinatário, assunto e mensagem inválidos.'); ; 'E-mail não aceito pelo provedor. Tente novamente após verificar a integração.');}finally{transport.close();} ; 'E-mail não configurado. Configure SMTP_HOST, SMTP_USER, SMTP_PASS e SMTP_FROM no servidor.'); |
| database_tables | mensagem_fila |
| database_operations | mensagemFila.create, mensagemFila.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | mensagem_fila; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:40 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:28 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:16 |
| status | NAO_VALIDADO |

## HTTP-044 — POST /api/comunicacao/whatsapp — sendWhatsApp

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-044 |
| module | comunicacao |
| functionality | POST /api/comunicacao/whatsapp — sendWhatsApp |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:144 handleSendMessage |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | handleSendMessage |
| validation | Body: { phone: string; text: string } |
| api_endpoint | POST /api/comunicacao/whatsapp |
| controller | ComunicacaoController.sendWhatsApp — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:45 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:34 sendWhatsApp |
| business_rules | Regras e exceções no controller/service citados; 'Telefone com DDI e mensagem são obrigatórios.'); ; 'WhatsApp não enviado. Confira a conexão do número oficial.');} |
| database_tables | mensagem_fila |
| database_operations | mensagemFila.create, mensagemFila.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | mensagem_fila; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:45 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:34 |
| status | NAO_VALIDADO |

## HTTP-045 — POST /api/comunicacao/whatsapp/confirmacao — sendConfirmacao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-045 |
| module | comunicacao |
| functionality | POST /api/comunicacao/whatsapp/confirmacao — sendConfirmacao |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: { pacienteNome: string; responsavelPhone: string; dataHora: string } |
| api_endpoint | POST /api/comunicacao/whatsapp/confirmacao |
| controller | ComunicacaoController.sendConfirmacao — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:50 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:34 sendWhatsApp; apps/backend/src/modules/comunicacao/comunicacao.service.ts:43 sendAgendamentoConfirmacao |
| business_rules | Regras e exceções no controller/service citados; 'Telefone com DDI e mensagem são obrigatórios.'); ; 'WhatsApp não enviado. Confira a conexão do número oficial.');} |
| database_tables | mensagem_fila |
| database_operations | mensagemFila.create, mensagemFila.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | mensagem_fila; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:50 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:43 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:34 |
| status | NAO_VALIDADO |

## HTTP-046 — POST /api/comunicacao/whatsapp/cobranca — sendCobranca

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-046 |
| module | comunicacao |
| functionality | POST /api/comunicacao/whatsapp/cobranca — sendCobranca |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: { responsavelNome: string; responsavelPhone: string; valor: string; vencimento: string } |
| api_endpoint | POST /api/comunicacao/whatsapp/cobranca |
| controller | ComunicacaoController.sendCobranca — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:55 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:34 sendWhatsApp; apps/backend/src/modules/comunicacao/comunicacao.service.ts:46 sendLembreteCobranca |
| business_rules | Regras e exceções no controller/service citados; 'Telefone com DDI e mensagem são obrigatórios.'); ; 'WhatsApp não enviado. Confira a conexão do número oficial.');} |
| database_tables | mensagem_fila |
| database_operations | mensagemFila.create, mensagemFila.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | mensagem_fila; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:55 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:46 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:34 |
| status | NAO_VALIDADO |

## HTTP-047 — GET /api/comunicacao/chatbot/passos — getChatbotSteps

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-047 |
| module | comunicacao |
| functionality | GET /api/comunicacao/chatbot/passos — getChatbotSteps |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:118 res |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/comunicacao/chatbot/passos |
| controller | ComunicacaoController.getChatbotSteps — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:62 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:53 getChatbotSteps |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | chatbot_passos |
| database_operations | chatbotPasso.create, chatbotPasso.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | chatbot_passos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:62 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:53 |
| status | NAO_VALIDADO |

## HTTP-048 — POST /api/comunicacao/chatbot/passos — createOrUpdateStep

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-048 |
| module | comunicacao |
| functionality | POST /api/comunicacao/chatbot/passos — createOrUpdateStep |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:164 handleCreateOrUpdateStep |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | handleCreateOrUpdateStep |
| validation | Body: any |
| api_endpoint | POST /api/comunicacao/chatbot/passos |
| controller | ComunicacaoController.createOrUpdateStep — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:68 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:76 createOrUpdateChatbotStep |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | chatbot_passos |
| database_operations | chatbotPasso.create, chatbotPasso.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | chatbot_passos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:68 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:76 |
| status | NAO_VALIDADO |

## HTTP-049 — DELETE /api/comunicacao/chatbot/passos/:id — deleteStep

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-049 |
| module | comunicacao |
| functionality | DELETE /api/comunicacao/chatbot/passos/:id — deleteStep |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:185 handleDeleteStep |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | handleDeleteStep |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/comunicacao/chatbot/passos/:id |
| controller | ComunicacaoController.deleteStep — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:74 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:96 deleteChatbotStep |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | chatbot_passos |
| database_operations | chatbotPasso.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | chatbot_passos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:74 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:96 |
| status | NAO_VALIDADO |

## HTTP-050 — GET /api/comunicacao/chatbot/leads — getLeads

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-050 |
| module | comunicacao |
| functionality | GET /api/comunicacao/chatbot/leads — getLeads |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:105 res |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/comunicacao/chatbot/leads |
| controller | ComunicacaoController.getLeads — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:80 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:102 getLeads |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | triagem_leads |
| database_operations | triagemLead.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | triagem_leads; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:80 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:102 |
| status | NAO_VALIDADO |

## HTTP-051 — POST /api/comunicacao/chatbot/leads — createOrUpdateLead

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-051 |
| module | comunicacao |
| functionality | POST /api/comunicacao/chatbot/leads — createOrUpdateLead |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:196 handleUpdateLeadStatus |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | handleUpdateLeadStatus |
| validation | Body: any |
| api_endpoint | POST /api/comunicacao/chatbot/leads |
| controller | ComunicacaoController.createOrUpdateLead — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:86 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:108 createOrUpdateLead |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | triagem_leads |
| database_operations | triagemLead.create, triagemLead.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | triagem_leads; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:86 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:108 |
| status | NAO_VALIDADO |

## HTTP-052 — DELETE /api/comunicacao/chatbot/leads/:id — deleteLead

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-052 |
| module | comunicacao |
| functionality | DELETE /api/comunicacao/chatbot/leads/:id — deleteLead |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:211 handleDeleteLead |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx |
| trigger_event | handleDeleteLead |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/comunicacao/chatbot/leads/:id |
| controller | ComunicacaoController.deleteLead — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:92 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:133 deleteLead |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | triagem_leads |
| database_operations | triagemLead.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | triagem_leads; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:92 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:133 |
| status | NAO_VALIDADO |

## HTTP-053 — POST /api/comunicacao/chatbot/interagir — interagirChatbot

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-053 |
| module | comunicacao |
| functionality | POST /api/comunicacao/chatbot/interagir — interagirChatbot |
| entry_point | apps/frontend/src/components/pages/comunicacao-page.tsx:238 res; apps/landingpage/src/components/ChatbotWidget.tsx:49 response; apps/landingpage/src/components/ChatbotWidget.tsx:79 response |
| frontend_component | apps/frontend/src/components/pages/comunicacao-page.tsx; apps/landingpage/src/components/ChatbotWidget.tsx |
| trigger_event | res; response |
| validation | Body: { phone: string; text: string } |
| api_endpoint | POST /api/comunicacao/chatbot/interagir |
| controller | ComunicacaoController.interagirChatbot — apps/backend/src/modules/comunicacao/comunicacao.controller.ts:98 |
| service | apps/backend/src/modules/comunicacao/comunicacao.service.ts:139 interagirChatbot; apps/backend/src/modules/comunicacao/comunicacao.service.ts:53 getChatbotSteps |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | chatbot_passos, triagem_leads |
| database_operations | chatbotPasso.create, chatbotPasso.findMany, triagemLead.create, triagemLead.findFirst, triagemLead.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | chatbot_passos, triagem_leads; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/comunicacao/comunicacao.controller.ts:98 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:139 ; apps/backend/src/modules/comunicacao/comunicacao.service.ts:53 |
| status | NAO_VALIDADO |

## HTTP-054 — POST /api/contratos/:id/upload — uploadPDF

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-054 |
| module | contratos |
| functionality | POST /api/contratos/:id/upload — uploadPDF |
| entry_point | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:96 handleCreateContrato |
| frontend_component | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx |
| trigger_event | handleCreateContrato |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/contratos/:id/upload |
| controller | ContratosController.uploadPDF — apps/backend/src/modules/contratos/contratos.controller.ts:14 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:121 updateCaminho |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contratos |
| database_operations | contrato.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | contratos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:14 ; apps/backend/src/modules/contratos/contratos.service.ts:121 |
| status | NAO_VALIDADO |

## HTTP-055 — GET /api/contratos — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-055 |
| module | contratos |
| functionality | GET /api/contratos — findAll |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/contratos |
| controller | ContratosController.findAll — apps/backend/src/modules/contratos/contratos.controller.ts:43 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:10 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contratos |
| database_operations | contrato.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | contratos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:43 ; apps/backend/src/modules/contratos/contratos.service.ts:10 |
| status | NAO_VALIDADO |

## HTTP-056 — GET /api/contratos/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-056 |
| module | contratos |
| functionality | GET /api/contratos/paciente/:id — findByPaciente |
| entry_point | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:61 res |
| frontend_component | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/contratos/paciente/:id |
| controller | ContratosController.findByPaciente — apps/backend/src/modules/contratos/contratos.controller.ts:48 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:16 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contratos |
| database_operations | contrato.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | contratos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:48 ; apps/backend/src/modules/contratos/contratos.service.ts:16 |
| status | NAO_VALIDADO |

## HTTP-057 — GET /api/contratos/modelos — findAllTemplates

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-057 |
| module | contratos |
| functionality | GET /api/contratos/modelos — findAllTemplates |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx:62 res |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/contratos/modelos |
| controller | ContratosController.findAllTemplates — apps/backend/src/modules/contratos/contratos.controller.ts:54 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:130 findAllTemplates |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | modelos_contrato |
| database_operations | modeloContrato.create, modeloContrato.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | modelos_contrato; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:54 ; apps/backend/src/modules/contratos/contratos.service.ts:130 |
| status | NAO_VALIDADO |

## HTTP-058 — POST /api/contratos/modelos — createTemplate

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-058 |
| module | contratos |
| functionality | POST /api/contratos/modelos — createTemplate |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx:173 res |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx |
| trigger_event | res |
| validation | Body: any |
| api_endpoint | POST /api/contratos/modelos |
| controller | ContratosController.createTemplate — apps/backend/src/modules/contratos/contratos.controller.ts:59 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:230 createTemplate |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | modelos_contrato |
| database_operations | modeloContrato.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | modelos_contrato; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:59 ; apps/backend/src/modules/contratos/contratos.service.ts:230 |
| status | NAO_VALIDADO |

## HTTP-059 — POST /api/contratos/modelos/:id/upload — uploadModeloPDF

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-059 |
| module | contratos |
| functionality | POST /api/contratos/modelos/:id/upload — uploadModeloPDF |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx:181 handleSaveTemplate |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx |
| trigger_event | handleSaveTemplate |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/contratos/modelos/:id/upload |
| controller | ContratosController.uploadModeloPDF — apps/backend/src/modules/contratos/contratos.controller.ts:64 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:247 updateModeloArquivoUrl |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | modelos_contrato |
| database_operations | modeloContrato.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | modelos_contrato; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:64 ; apps/backend/src/modules/contratos/contratos.service.ts:247 |
| status | NAO_VALIDADO |

## HTTP-060 — PUT /api/contratos/modelos/:id — updateTemplate

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-060 |
| module | contratos |
| functionality | PUT /api/contratos/modelos/:id — updateTemplate |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx:169 res; apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:122 submitSignature |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx; apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx |
| trigger_event | res; submitSignature |
| validation | Body: any |
| api_endpoint | PUT /api/contratos/modelos/:id |
| controller | ContratosController.updateTemplate — apps/backend/src/modules/contratos/contratos.controller.ts:93 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:234 updateTemplate |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | modelos_contrato |
| database_operations | modeloContrato.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | modelos_contrato; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:93 ; apps/backend/src/modules/contratos/contratos.service.ts:234 |
| status | NAO_VALIDADO |

## HTTP-061 — DELETE /api/contratos/modelos/:id — deleteTemplate

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-061 |
| module | contratos |
| functionality | DELETE /api/contratos/modelos/:id — deleteTemplate |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx:201 handleDeleteTemplate |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx |
| trigger_event | handleDeleteTemplate |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/contratos/modelos/:id |
| controller | ContratosController.deleteTemplate — apps/backend/src/modules/contratos/contratos.controller.ts:98 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:241 deleteTemplate |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | modelos_contrato |
| database_operations | modeloContrato.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | modelos_contrato; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:98 ; apps/backend/src/modules/contratos/contratos.service.ts:241 |
| status | NAO_VALIDADO |

## HTTP-062 — POST /api/contratos — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-062 |
| module | contratos |
| functionality | POST /api/contratos — create |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx:133 handleSendToPaciente; apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:80 res |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx; apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx |
| trigger_event | handleSendToPaciente; res |
| validation | Body: any |
| api_endpoint | POST /api/contratos |
| controller | ContratosController.create — apps/backend/src/modules/contratos/contratos.controller.ts:103 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:22 create; apps/backend/src/modules/contratos/contratos.service.ts:75 gerarFinanceiroContrato |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contratos, lancamentos |
| database_operations | contrato.create, contrato.findUnique, contrato.update, lancamento.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | contratos, lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:103 ; apps/backend/src/modules/contratos/contratos.service.ts:22 ; apps/backend/src/modules/contratos/contratos.service.ts:75 |
| status | NAO_VALIDADO |

## HTTP-063 — PUT /api/contratos/:id/assinar — sign

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-063 |
| module | contratos |
| functionality | PUT /api/contratos/:id/assinar — sign |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx:169 res; apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:122 submitSignature |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx; apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx |
| trigger_event | res; submitSignature |
| validation | Body: { assinaturaBase64?: string } |
| api_endpoint | PUT /api/contratos/:id/assinar |
| controller | ContratosController.sign — apps/backend/src/modules/contratos/contratos.controller.ts:108 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:38 saveBase64Signature; apps/backend/src/modules/contratos/contratos.service.ts:56 sign; apps/backend/src/modules/contratos/contratos.service.ts:75 gerarFinanceiroContrato |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contratos, lancamentos |
| database_operations | contrato.findUnique, contrato.update, lancamento.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | contratos, lancamentos; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:108 ; apps/backend/src/modules/contratos/contratos.service.ts:56 ; apps/backend/src/modules/contratos/contratos.service.ts:38 ; apps/backend/src/modules/contratos/contratos.service.ts:75 |
| status | NAO_VALIDADO |

## HTTP-064 — DELETE /api/contratos/:id — delete

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-064 |
| module | contratos |
| functionality | DELETE /api/contratos/:id — delete |
| entry_point | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:137 handleDeleteContrato |
| frontend_component | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx |
| trigger_event | handleDeleteContrato |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/contratos/:id |
| controller | ContratosController.delete — apps/backend/src/modules/contratos/contratos.controller.ts:116 |
| service | apps/backend/src/modules/contratos/contratos.service.ts:115 delete |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contratos |
| database_operations | contrato.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | contratos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/contratos/contratos.controller.ts:116 ; apps/backend/src/modules/contratos/contratos.service.ts:115 |
| status | NAO_VALIDADO |

## HTTP-065 — GET /api/dashboard — getDashboard

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-065 |
| module | dashboard |
| functionality | GET /api/dashboard — getDashboard |
| entry_point | apps/frontend/src/components/pages/dashboard-page.tsx:265 [dashRes, hojeRes, alertasRes, finRes] |
| frontend_component | apps/frontend/src/components/pages/dashboard-page.tsx |
| trigger_event | [dashRes, hojeRes, alertasRes, finRes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/dashboard |
| controller | DashboardController.getDashboard — apps/backend/src/modules/dashboard/dashboard.controller.ts:11 |
| service | apps/backend/src/modules/dashboard/dashboard.service.ts:196 getEvolucaoFinanceira; apps/backend/src/modules/dashboard/dashboard.service.ts:223 getOcupacaoProfissionais; apps/backend/src/modules/dashboard/dashboard.service.ts:9 getDashboard |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos, lancamentos, pacientes, profissionais |
| database_operations | agendamento.count, lancamento.aggregate, paciente.count, profissional.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos, lancamentos, pacientes, profissionais; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/dashboard/dashboard.controller.ts:11 ; apps/backend/src/modules/dashboard/dashboard.service.ts:9 ; apps/backend/src/modules/dashboard/dashboard.service.ts:196 ; apps/backend/src/modules/dashboard/dashboard.service.ts:223 |
| status | NAO_VALIDADO |

## HTTP-066 — GET /api/dashboard/hoje — getHoje

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-066 |
| module | dashboard |
| functionality | GET /api/dashboard/hoje — getHoje |
| entry_point | apps/frontend/src/components/pages/dashboard-page.tsx:266 [dashRes, hojeRes, alertasRes, finRes] |
| frontend_component | apps/frontend/src/components/pages/dashboard-page.tsx |
| trigger_event | [dashRes, hojeRes, alertasRes, finRes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/dashboard/hoje |
| controller | DashboardController.getHoje — apps/backend/src/modules/dashboard/dashboard.controller.ts:17 |
| service | apps/backend/src/modules/dashboard/dashboard.service.ts:101 getAgendamentosHoje |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos |
| database_operations | agendamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/dashboard/dashboard.controller.ts:17 ; apps/backend/src/modules/dashboard/dashboard.service.ts:101 |
| status | NAO_VALIDADO |

## HTTP-067 — GET /api/dashboard/alertas — getAlertas

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-067 |
| module | dashboard |
| functionality | GET /api/dashboard/alertas — getAlertas |
| entry_point | apps/frontend/src/components/pages/dashboard-page.tsx:267 [dashRes, hojeRes, alertasRes, finRes] |
| frontend_component | apps/frontend/src/components/pages/dashboard-page.tsx |
| trigger_event | [dashRes, hojeRes, alertasRes, finRes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/dashboard/alertas |
| controller | DashboardController.getAlertas — apps/backend/src/modules/dashboard/dashboard.controller.ts:23 |
| service | apps/backend/src/modules/dashboard/dashboard.service.ts:119 getAlertas |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.count |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/dashboard/dashboard.controller.ts:23 ; apps/backend/src/modules/dashboard/dashboard.service.ts:119 |
| status | NAO_VALIDADO |

## HTTP-068 — GET /api/dashboard/aniversariantes — getAniversariantes

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-068 |
| module | dashboard |
| functionality | GET /api/dashboard/aniversariantes — getAniversariantes |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/dashboard/aniversariantes |
| controller | DashboardController.getAniversariantes — apps/backend/src/modules/dashboard/dashboard.controller.ts:29 |
| service | apps/backend/src/modules/dashboard/dashboard.service.ts:146 getAniversariantes |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | Sem acesso Prisma identificado / serviço externo |
| database_operations | N/A ou operação indireta não inferida |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | ; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/dashboard/dashboard.controller.ts:29 ; apps/backend/src/modules/dashboard/dashboard.service.ts:146 |
| status | NAO_VALIDADO |

## HTTP-069 — GET /api/dashboard/financeiro — getFinanceiro

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-069 |
| module | dashboard |
| functionality | GET /api/dashboard/financeiro — getFinanceiro |
| entry_point | apps/frontend/src/components/pages/dashboard-page.tsx:268 [dashRes, hojeRes, alertasRes, finRes] |
| frontend_component | apps/frontend/src/components/pages/dashboard-page.tsx |
| trigger_event | [dashRes, hojeRes, alertasRes, finRes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/dashboard/financeiro |
| controller | DashboardController.getFinanceiro — apps/backend/src/modules/dashboard/dashboard.controller.ts:35 |
| service | apps/backend/src/modules/dashboard/dashboard.service.ts:162 getResumoFinanceiro |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.aggregate |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/dashboard/dashboard.controller.ts:35 ; apps/backend/src/modules/dashboard/dashboard.service.ts:162 |
| status | NAO_VALIDADO |

## HTTP-070 — GET /api/escolar — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-070 |
| module | escolar |
| functionality | GET /api/escolar — findAll |
| entry_point | apps/frontend/src/components/pages/escolar-page.tsx:56 [resEscolar, resPacientes] |
| frontend_component | apps/frontend/src/components/pages/escolar-page.tsx |
| trigger_event | [resEscolar, resPacientes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/escolar |
| controller | EscolarController.findAll — apps/backend/src/modules/escolar/escolar.controller.ts:11 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:8 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contatos_escolares |
| database_operations | contatoEscolar.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | contatos_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:11 ; apps/backend/src/modules/escolar/escolar.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-071 — GET /api/escolar/paciente/:id — findContatosByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-071 |
| module | escolar |
| functionality | GET /api/escolar/paciente/:id — findContatosByPaciente |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/escolar/paciente/:id |
| controller | EscolarController.findContatosByPaciente — apps/backend/src/modules/escolar/escolar.controller.ts:16 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:25 findContatosByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contatos_escolares |
| database_operations | contatoEscolar.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | contatos_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:16 ; apps/backend/src/modules/escolar/escolar.service.ts:25 |
| status | NAO_VALIDADO |

## HTTP-072 — POST /api/escolar/contatos — createContato

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-072 |
| module | escolar |
| functionality | POST /api/escolar/contatos — createContato |
| entry_point | apps/frontend/src/components/pages/escolar-page.tsx:91 res |
| frontend_component | apps/frontend/src/components/pages/escolar-page.tsx |
| trigger_event | res |
| validation | Body: any |
| api_endpoint | POST /api/escolar/contatos |
| controller | EscolarController.createContato — apps/backend/src/modules/escolar/escolar.controller.ts:21 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:43 createContato |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contatos_escolares |
| database_operations | contatoEscolar.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | contatos_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:21 ; apps/backend/src/modules/escolar/escolar.service.ts:43 |
| status | NAO_VALIDADO |

## HTTP-073 — DELETE /api/escolar/contatos/:id — deleteContato

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-073 |
| module | escolar |
| functionality | DELETE /api/escolar/contatos/:id — deleteContato |
| entry_point | apps/frontend/src/components/pages/escolar-page.tsx:125 handleDeleteContato |
| frontend_component | apps/frontend/src/components/pages/escolar-page.tsx |
| trigger_event | handleDeleteContato |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/escolar/contatos/:id |
| controller | EscolarController.deleteContato — apps/backend/src/modules/escolar/escolar.controller.ts:26 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:54 deleteContato |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contatos_escolares, relatorios_escolares, reunioes_escolares |
| database_operations | contatoEscolar.delete, relatorioEscolar.deleteMany, reuniaoEscolar.deleteMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | contatos_escolares, relatorios_escolares, reunioes_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:26 ; apps/backend/src/modules/escolar/escolar.service.ts:54 |
| status | NAO_VALIDADO |

## HTTP-074 — POST /api/escolar/reunioes — createReuniao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-074 |
| module | escolar |
| functionality | POST /api/escolar/reunioes — createReuniao |
| entry_point | apps/frontend/src/components/pages/escolar-page.tsx:141 res |
| frontend_component | apps/frontend/src/components/pages/escolar-page.tsx |
| trigger_event | res |
| validation | Body: any |
| api_endpoint | POST /api/escolar/reunioes |
| controller | EscolarController.createReuniao — apps/backend/src/modules/escolar/escolar.controller.ts:31 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:63 createReuniao |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | reunioes_escolares |
| database_operations | reuniaoEscolar.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | reunioes_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:31 ; apps/backend/src/modules/escolar/escolar.service.ts:63 |
| status | NAO_VALIDADO |

## HTTP-075 — DELETE /api/escolar/reunioes/:id — deleteReuniao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-075 |
| module | escolar |
| functionality | DELETE /api/escolar/reunioes/:id — deleteReuniao |
| entry_point | apps/frontend/src/components/pages/escolar-page.tsx:174 handleDeleteReuniao |
| frontend_component | apps/frontend/src/components/pages/escolar-page.tsx |
| trigger_event | handleDeleteReuniao |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/escolar/reunioes/:id |
| controller | EscolarController.deleteReuniao — apps/backend/src/modules/escolar/escolar.controller.ts:36 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:72 deleteReuniao |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | reunioes_escolares |
| database_operations | reuniaoEscolar.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | reunioes_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:36 ; apps/backend/src/modules/escolar/escolar.service.ts:72 |
| status | NAO_VALIDADO |

## HTTP-076 — POST /api/escolar/relatorios — createRelatorio

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-076 |
| module | escolar |
| functionality | POST /api/escolar/relatorios — createRelatorio |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/escolar/relatorios |
| controller | EscolarController.createRelatorio — apps/backend/src/modules/escolar/escolar.controller.ts:41 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:78 createRelatorio |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | relatorios_escolares |
| database_operations | relatorioEscolar.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | relatorios_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:41 ; apps/backend/src/modules/escolar/escolar.service.ts:78 |
| status | NAO_VALIDADO |

## HTTP-077 — PUT /api/escolar/relatorios/:id/enviar — sendRelatorio

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-077 |
| module | escolar |
| functionality | PUT /api/escolar/relatorios/:id/enviar — sendRelatorio |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | PUT /api/escolar/relatorios/:id/enviar |
| controller | EscolarController.sendRelatorio — apps/backend/src/modules/escolar/escolar.controller.ts:46 |
| service | apps/backend/src/modules/escolar/escolar.service.ts:82 sendRelatorio |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | relatorios_escolares |
| database_operations | relatorioEscolar.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | relatorios_escolares; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/escolar/escolar.controller.ts:46 ; apps/backend/src/modules/escolar/escolar.service.ts:82 |
| status | NAO_VALIDADO |

## HTTP-078 — GET /api/exercicios/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-078 |
| module | exercicios |
| functionality | GET /api/exercicios/paciente/:id — findByPaciente |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:106 [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; apps/frontend/src/components/pages/prontuarios-page.tsx:159 res |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx; apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/exercicios/paciente/:id |
| controller | ExerciciosController.findByPaciente — apps/backend/src/modules/exercicios/exercicios.controller.ts:11 |
| service | apps/backend/src/modules/exercicios/exercicios.service.ts:8 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | exercicios_casa |
| database_operations | exercicioCasa.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | exercicios_casa; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/exercicios/exercicios.controller.ts:11 ; apps/backend/src/modules/exercicios/exercicios.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-079 — POST /api/exercicios — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-079 |
| module | exercicios |
| functionality | POST /api/exercicios — create |
| entry_point | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:92 response |
| frontend_component | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx |
| trigger_event | response |
| validation | Body: any |
| api_endpoint | POST /api/exercicios |
| controller | ExerciciosController.create — apps/backend/src/modules/exercicios/exercicios.controller.ts:16 |
| service | apps/backend/src/modules/exercicios/exercicios.service.ts:14 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | exercicios_casa |
| database_operations | exercicioCasa.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | exercicios_casa; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/exercicios/exercicios.controller.ts:16 ; apps/backend/src/modules/exercicios/exercicios.service.ts:14 |
| status | NAO_VALIDADO |

## HTTP-080 — PUT /api/exercicios/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-080 |
| module | exercicios |
| functionality | PUT /api/exercicios/:id — update |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:186 handleCompleteExercise |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx |
| trigger_event | handleCompleteExercise |
| validation | Body: any |
| api_endpoint | PUT /api/exercicios/:id |
| controller | ExerciciosController.update — apps/backend/src/modules/exercicios/exercicios.controller.ts:21 |
| service | apps/backend/src/modules/exercicios/exercicios.service.ts:18 update |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | exercicios_casa |
| database_operations | exercicioCasa.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | exercicios_casa; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/exercicios/exercicios.controller.ts:21 ; apps/backend/src/modules/exercicios/exercicios.service.ts:18 |
| status | NAO_VALIDADO |

## HTTP-081 — DELETE /api/exercicios/:id — delete

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-081 |
| module | exercicios |
| functionality | DELETE /api/exercicios/:id — delete |
| entry_point | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:109 handleDeleteRecurso |
| frontend_component | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx |
| trigger_event | handleDeleteRecurso |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/exercicios/:id |
| controller | ExerciciosController.delete — apps/backend/src/modules/exercicios/exercicios.controller.ts:26 |
| service | apps/backend/src/modules/exercicios/exercicios.service.ts:25 delete |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | exercicios_casa |
| database_operations | exercicioCasa.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | exercicios_casa; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/exercicios/exercicios.controller.ts:26 ; apps/backend/src/modules/exercicios/exercicios.service.ts:25 |
| status | NAO_VALIDADO |

## HTTP-082 — GET /api/financeiro/meus-contracheques — findMyContracheques

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-082 |
| module | financeiro |
| functionality | GET /api/financeiro/meus-contracheques — findMyContracheques |
| entry_point | apps/frontend/src/components/pages/perfil-page.tsx:52 res |
| frontend_component | apps/frontend/src/components/pages/perfil-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/meus-contracheques |
| controller | FinanceiroController.findMyContracheques — apps/backend/src/modules/financeiro/financeiro.controller.ts:14 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:68 findMyContracheques |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:14 ; apps/backend/src/modules/financeiro/financeiro.service.ts:68 |
| status | NAO_VALIDADO |

## HTTP-083 — GET /api/financeiro/caixa/status — getCaixaStatus

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-083 |
| module | financeiro |
| functionality | GET /api/financeiro/caixa/status — getCaixaStatus |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:190 res |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/caixa/status |
| controller | FinanceiroController.getCaixaStatus — apps/backend/src/modules/financeiro/financeiro.controller.ts:21 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:74 getCaixaStatus |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | fechamentos_caixa, lancamentos |
| database_operations | fechamentoCaixa.findFirst, lancamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | fechamentos_caixa, lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:21 ; apps/backend/src/modules/financeiro/financeiro.service.ts:74 |
| status | NAO_VALIDADO |

## HTTP-084 — POST /api/financeiro/caixa/abrir — abrirCaixa

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-084 |
| module | financeiro |
| functionality | POST /api/financeiro/caixa/abrir — abrirCaixa |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:334 handleAbrirCaixa |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | handleAbrirCaixa |
| validation | Body: { saldoInicial: number } |
| api_endpoint | POST /api/financeiro/caixa/abrir |
| controller | FinanceiroController.abrirCaixa — apps/backend/src/modules/financeiro/financeiro.controller.ts:26 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:113 abrirCaixa |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | fechamentos_caixa |
| database_operations | fechamentoCaixa.create, fechamentoCaixa.findFirst |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | fechamentos_caixa; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:26 ; apps/backend/src/modules/financeiro/financeiro.service.ts:113 |
| status | NAO_VALIDADO |

## HTTP-085 — POST /api/financeiro/caixa/fechar — fecharCaixa

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-085 |
| module | financeiro |
| functionality | POST /api/financeiro/caixa/fechar — fecharCaixa |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:350 handleFecharCaixa |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | handleFecharCaixa |
| validation | Body: { conferidoDinh: number; justificativa?: string } |
| api_endpoint | POST /api/financeiro/caixa/fechar |
| controller | FinanceiroController.fecharCaixa — apps/backend/src/modules/financeiro/financeiro.controller.ts:31 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:128 fecharCaixa; apps/backend/src/modules/financeiro/financeiro.service.ts:74 getCaixaStatus |
| business_rules | Regras e exceções no controller/service citados; 'Não há caixa aberto para este operador.'); |
| database_tables | fechamentos_caixa, lancamentos |
| database_operations | fechamentoCaixa.findFirst, fechamentoCaixa.update, lancamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | fechamentos_caixa, lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:31 ; apps/backend/src/modules/financeiro/financeiro.service.ts:128 ; apps/backend/src/modules/financeiro/financeiro.service.ts:74 |
| status | NAO_VALIDADO |

## HTTP-086 — GET /api/financeiro/caixa/historico — getHistoricoCaixas

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-086 |
| module | financeiro |
| functionality | GET /api/financeiro/caixa/historico — getHistoricoCaixas |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:199 res |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/caixa/historico |
| controller | FinanceiroController.getHistoricoCaixas — apps/backend/src/modules/financeiro/financeiro.controller.ts:36 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:152 getHistoricoCaixas |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | fechamentos_caixa |
| database_operations | fechamentoCaixa.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | fechamentos_caixa; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:36 ; apps/backend/src/modules/financeiro/financeiro.service.ts:152 |
| status | NAO_VALIDADO |

## HTTP-087 — POST /api/financeiro/caixa/aprovar/:id — aprovarCaixa

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-087 |
| module | financeiro |
| functionality | POST /api/financeiro/caixa/aprovar/:id — aprovarCaixa |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:367 handleAprovarCaixa |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | handleAprovarCaixa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/financeiro/caixa/aprovar/:id |
| controller | FinanceiroController.aprovarCaixa — apps/backend/src/modules/financeiro/financeiro.controller.ts:41 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:161 aprovarCaixa |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | fechamentos_caixa |
| database_operations | fechamentoCaixa.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | fechamentos_caixa; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:41 ; apps/backend/src/modules/financeiro/financeiro.service.ts:161 |
| status | NAO_VALIDADO |

## HTTP-088 — GET /api/financeiro/adiantamentos — getAdiantamentos

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-088 |
| module | financeiro |
| functionality | GET /api/financeiro/adiantamentos — getAdiantamentos |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:220 res; apps/frontend/src/components/pages/financeiro-page.tsx:1085 res |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/adiantamentos |
| controller | FinanceiroController.getAdiantamentos — apps/backend/src/modules/financeiro/financeiro.controller.ts:47 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:170 getAdiantamentos |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | adiantamentos |
| database_operations | adiantamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | adiantamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:47 ; apps/backend/src/modules/financeiro/financeiro.service.ts:170 |
| status | NAO_VALIDADO |

## HTTP-089 — POST /api/financeiro/adiantamentos — createAdiantamento

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-089 |
| module | financeiro |
| functionality | POST /api/financeiro/adiantamentos — createAdiantamento |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:400 handleAddAdvance |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | handleAddAdvance |
| validation | Body: any |
| api_endpoint | POST /api/financeiro/adiantamentos |
| controller | FinanceiroController.createAdiantamento — apps/backend/src/modules/financeiro/financeiro.controller.ts:52 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:183 createAdiantamento |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | adiantamentos |
| database_operations | adiantamento.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | adiantamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:52 ; apps/backend/src/modules/financeiro/financeiro.service.ts:183 |
| status | NAO_VALIDADO |

## HTTP-090 — DELETE /api/financeiro/adiantamentos/:id — deleteAdiantamento

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-090 |
| module | financeiro |
| functionality | DELETE /api/financeiro/adiantamentos/:id — deleteAdiantamento |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:417 handleDeleteAdvance |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | handleDeleteAdvance |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/financeiro/adiantamentos/:id |
| controller | FinanceiroController.deleteAdiantamento — apps/backend/src/modules/financeiro/financeiro.controller.ts:57 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:194 deleteAdiantamento |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | adiantamentos |
| database_operations | adiantamento.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | adiantamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:57 ; apps/backend/src/modules/financeiro/financeiro.service.ts:194 |
| status | NAO_VALIDADO |

## HTTP-091 — GET /api/financeiro/repasses/:mes — getRepassesTerapeutas

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-091 |
| module | financeiro |
| functionality | GET /api/financeiro/repasses/:mes — getRepassesTerapeutas |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:209 res; apps/frontend/src/components/payment-code.tsx:7 PaymentCode |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx; apps/frontend/src/components/payment-code.tsx |
| trigger_event | PaymentCode; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/repasses/:mes |
| controller | FinanceiroController.getRepassesTerapeutas — apps/backend/src/modules/financeiro/financeiro.controller.ts:63 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:202 getRepassesTerapeutas |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos, lancamentos |
| database_operations | agendamento.findMany, lancamento.findFirst |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos, lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:63 ; apps/backend/src/modules/financeiro/financeiro.service.ts:202 |
| status | NAO_VALIDADO |

## HTTP-092 — POST /api/financeiro/repasses/lancar — lancarRepasse

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-092 |
| module | financeiro |
| functionality | POST /api/financeiro/repasses/lancar — lancarRepasse |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:380 handleLancarRepasse |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | handleLancarRepasse |
| validation | Body: any |
| api_endpoint | POST /api/financeiro/repasses/lancar |
| controller | FinanceiroController.lancarRepasse — apps/backend/src/modules/financeiro/financeiro.controller.ts:68 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:275 lancarRepasse |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:68 ; apps/backend/src/modules/financeiro/financeiro.service.ts:275 |
| status | NAO_VALIDADO |

## HTTP-093 — GET /api/financeiro/previsao-dre — getPrevisaoDRE

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-093 |
| module | financeiro |
| functionality | GET /api/financeiro/previsao-dre — getPrevisaoDRE |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:242 res |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/previsao-dre |
| controller | FinanceiroController.getPrevisaoDRE — apps/backend/src/modules/financeiro/financeiro.controller.ts:73 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:294 getPrevisaoDRE |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | contratos, lancamentos, usuarios |
| database_operations | contrato.findMany, lancamento.findMany, usuario.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | contratos, lancamentos, usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:73 ; apps/backend/src/modules/financeiro/financeiro.service.ts:294 |
| status | NAO_VALIDADO |

## HTTP-094 — GET /api/financeiro — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-094 |
| module | financeiro |
| functionality | GET /api/financeiro — findAll |
| entry_point | apps/frontend/src/components/legacy-payroll-links.tsx:7 load; apps/frontend/src/components/pages/financeiro-page.tsx:126 res |
| frontend_component | apps/frontend/src/components/legacy-payroll-links.tsx; apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | load; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro |
| controller | FinanceiroController.findAll — apps/backend/src/modules/financeiro/financeiro.controller.ts:78 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:8 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:78 ; apps/backend/src/modules/financeiro/financeiro.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-095 — POST /api/financeiro — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-095 |
| module | financeiro |
| functionality | POST /api/financeiro — create |
| entry_point | apps/frontend/src/components/pages/agenda-page.tsx:215 handleConfirmPago; apps/frontend/src/components/pages/financeiro-page.tsx:279 handleCreateLancamento; apps/frontend/src/components/pages/financeiro-page.tsx:293 handleCreateLancamento; apps/frontend/src/components/pages/financeiro-page.tsx:580 handleLaunchPayroll |
| frontend_component | apps/frontend/src/components/pages/agenda-page.tsx; apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | handleConfirmPago; handleCreateLancamento; handleLaunchPayroll |
| validation | Body: any |
| api_endpoint | POST /api/financeiro |
| controller | FinanceiroController.create — apps/backend/src/modules/financeiro/financeiro.controller.ts:79 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:22 create |
| business_rules | Regras e exceções no controller/service citados; 'O valor deve ser positivo.'); ; 'Holerite exige despesa e mês de referência.'); ; 'Adiantamentos inválidos.'); ; 'Adiantamento já descontado ou pertencente a outro colaborador.'); ; 'Adiantamentos já processados. Atualize a folha.'); |
| database_tables | adiantamentos, lancamentos |
| database_operations | adiantamento.findMany, adiantamento.updateMany, lancamento.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | adiantamentos, lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:79 ; apps/backend/src/modules/financeiro/financeiro.service.ts:22 |
| status | NAO_VALIDADO |

## HTTP-096 — PUT /api/financeiro/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-096 |
| module | financeiro |
| functionality | PUT /api/financeiro/:id — update |
| entry_point | apps/frontend/src/components/legacy-payroll-links.tsx:10 LegacyPayrollLinks; apps/frontend/src/components/pages/financeiro-page.tsx:318 handlePagar; apps/frontend/src/components/payment-settings.tsx:13 PaymentSettings |
| frontend_component | apps/frontend/src/components/legacy-payroll-links.tsx; apps/frontend/src/components/pages/financeiro-page.tsx; apps/frontend/src/components/payment-settings.tsx |
| trigger_event | LegacyPayrollLinks; PaymentSettings; handlePagar |
| validation | Body: any |
| api_endpoint | PUT /api/financeiro/:id |
| controller | FinanceiroController.update — apps/backend/src/modules/financeiro/financeiro.controller.ts:80 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:39 update |
| business_rules | Regras e exceções no controller/service citados; 'Vincule apenas uma despesa com mês de referência.');} |
| database_tables | lancamentos |
| database_operations | lancamento.findUnique, lancamento.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:80 ; apps/backend/src/modules/financeiro/financeiro.service.ts:39 |
| status | NAO_VALIDADO |

## HTTP-097 — GET /api/financeiro/resumo/:mes — getResumo

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-097 |
| module | financeiro |
| functionality | GET /api/financeiro/resumo/:mes — getResumo |
| entry_point | apps/frontend/src/components/payment-code.tsx:7 PaymentCode |
| frontend_component | apps/frontend/src/components/payment-code.tsx |
| trigger_event | PaymentCode |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/resumo/:mes |
| controller | FinanceiroController.getResumo — apps/backend/src/modules/financeiro/financeiro.controller.ts:81 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:45 getResumoMes |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.aggregate |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:81 ; apps/backend/src/modules/financeiro/financeiro.service.ts:45 |
| status | NAO_VALIDADO |

## HTTP-098 — GET /api/financeiro/inadimplentes — getInadimplentes

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-098 |
| module | financeiro |
| functionality | GET /api/financeiro/inadimplentes — getInadimplentes |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/inadimplentes |
| controller | FinanceiroController.getInadimplentes — apps/backend/src/modules/financeiro/financeiro.controller.ts:82 |
| service | apps/backend/src/modules/financeiro/financeiro.service.ts:60 getInadimplentes |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/financeiro.controller.ts:82 ; apps/backend/src/modules/financeiro/financeiro.service.ts:60 |
| status | NAO_VALIDADO |

## HTTP-099 — GET /api/financeiro/configuracao-pagamentos — getConfig

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-099 |
| module | financeiro |
| functionality | GET /api/financeiro/configuracao-pagamentos — getConfig |
| entry_point | apps/frontend/src/components/payment-settings.tsx:10 PaymentSettings |
| frontend_component | apps/frontend/src/components/payment-settings.tsx |
| trigger_event | PaymentSettings |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/configuracao-pagamentos |
| controller | PaymentDocumentsController.getConfig — apps/backend/src/modules/financeiro/payment-documents.controller.ts:14 |
| service | Acesso direto no controller / auxiliar local |
| business_rules | Regras e exceções no controller/service citados; );return this.config();} |
| database_tables | configuracoes |
| database_operations | configuracao.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | configuracoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/payment-documents.controller.ts:14 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:13 |
| status | NAO_VALIDADO |

## HTTP-100 — PUT /api/financeiro/configuracao-pagamentos — saveConfig

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-100 |
| module | financeiro |
| functionality | PUT /api/financeiro/configuracao-pagamentos — saveConfig |
| entry_point | apps/frontend/src/components/legacy-payroll-links.tsx:10 LegacyPayrollLinks; apps/frontend/src/components/pages/financeiro-page.tsx:318 handlePagar; apps/frontend/src/components/payment-settings.tsx:13 PaymentSettings |
| frontend_component | apps/frontend/src/components/legacy-payroll-links.tsx; apps/frontend/src/components/pages/financeiro-page.tsx; apps/frontend/src/components/payment-settings.tsx |
| trigger_event | LegacyPayrollLinks; PaymentSettings; handlePagar |
| validation | Body: any |
| api_endpoint | PUT /api/financeiro/configuracao-pagamentos |
| controller | PaymentDocumentsController.saveConfig — apps/backend/src/modules/financeiro/payment-documents.controller.ts:16 |
| service | Acesso direto no controller / auxiliar local |
| business_rules | Regras e exceções no controller/service citados; ); ; 'Preencha os dados institucionais.'); |
| database_tables | configuracoes |
| database_operations | configuracao.upsert |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | configuracoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/payment-documents.controller.ts:16 |
| status | NAO_VALIDADO |

## HTTP-101 — GET /api/financeiro/:id/pix — pix

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-101 |
| module | financeiro |
| functionality | GET /api/financeiro/:id/pix — pix |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:209 res; apps/frontend/src/components/payment-code.tsx:7 PaymentCode |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx; apps/frontend/src/components/payment-code.tsx |
| trigger_event | PaymentCode; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/:id/pix |
| controller | PaymentDocumentsController.pix — apps/backend/src/modules/financeiro/payment-documents.controller.ts:36 |
| service | Acesso direto no controller / auxiliar local |
| business_rules | Regras e exceções no controller/service citados; 'Cobrança já encerrada.'); ; 'PIX ainda não configurado pela administração.'); ; ); ; 'Lançamento sem colaborador vinculado.'); ; ); ; 'Este documento exige uma receita.'); ; );} ; ); |
| database_tables | configuracoes, lancamentos, responsaveis |
| database_operations | configuracao.findUnique, lancamento.findUnique, responsavel.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | configuracoes, lancamentos, responsaveis; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/payment-documents.controller.ts:36 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:24 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:13 |
| status | NAO_VALIDADO |

## HTTP-102 — GET /api/financeiro/:id/recibo — receipt

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-102 |
| module | financeiro |
| functionality | GET /api/financeiro/:id/recibo — receipt |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:209 res |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/:id/recibo |
| controller | PaymentDocumentsController.receipt — apps/backend/src/modules/financeiro/payment-documents.controller.ts:43 |
| service | Acesso direto no controller / auxiliar local |
| business_rules | Regras e exceções no controller/service citados; 'O recibo só pode ser emitido após a baixa do pagamento.'); ; 'Configure nome, CPF/CNPJ e endereço do emissor.'); ; ); ; 'Lançamento sem colaborador vinculado.'); ; ); ; 'Este documento exige uma receita.'); ; );} ; ); |
| database_tables | configuracoes, lancamentos, responsaveis |
| database_operations | configuracao.findUnique, lancamento.findUnique, responsavel.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | configuracoes, lancamentos, responsaveis; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/payment-documents.controller.ts:43 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:24 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:13 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:52 |
| status | NAO_VALIDADO |

## HTTP-103 — GET /api/financeiro/:id/holerite — payslip

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-103 |
| module | financeiro |
| functionality | GET /api/financeiro/:id/holerite — payslip |
| entry_point | apps/frontend/src/components/pages/financeiro-page.tsx:209 res |
| frontend_component | apps/frontend/src/components/pages/financeiro-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/financeiro/:id/holerite |
| controller | PaymentDocumentsController.payslip — apps/backend/src/modules/financeiro/payment-documents.controller.ts:50 |
| service | Acesso direto no controller / auxiliar local |
| business_rules | Regras e exceções no controller/service citados; ); ; 'Lançamento sem colaborador vinculado.'); ; ); ; 'Este documento exige uma receita.'); ; );} ; ); |
| database_tables | configuracoes, lancamentos, responsaveis |
| database_operations | configuracao.findUnique, lancamento.findUnique, responsavel.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | configuracoes, lancamentos, responsaveis; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/financeiro/payment-documents.controller.ts:50 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:24 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:13 ; apps/backend/src/modules/financeiro/payment-documents.controller.ts:52 |
| status | NAO_VALIDADO |

## HTTP-104 — GET /api/frequencia — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-104 |
| module | frequencia |
| functionality | GET /api/frequencia — findAll |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/frequencia |
| controller | FrequenciaController.findAll — apps/backend/src/modules/frequencia/frequencia.controller.ts:11 |
| service | apps/backend/src/modules/frequencia/frequencia.service.ts:8 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | frequencias |
| database_operations | frequencia.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | frequencias; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/frequencia/frequencia.controller.ts:11 ; apps/backend/src/modules/frequencia/frequencia.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-105 — GET /api/frequencia/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-105 |
| module | frequencia |
| functionality | GET /api/frequencia/paciente/:id — findByPaciente |
| entry_point | apps/frontend/src/components/pages/prontuarios-page.tsx:151 res |
| frontend_component | apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/frequencia/paciente/:id |
| controller | FrequenciaController.findByPaciente — apps/backend/src/modules/frequencia/frequencia.controller.ts:16 |
| service | apps/backend/src/modules/frequencia/frequencia.service.ts:27 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | frequencias |
| database_operations | frequencia.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | frequencias; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/frequencia/frequencia.controller.ts:16 ; apps/backend/src/modules/frequencia/frequencia.service.ts:27 |
| status | NAO_VALIDADO |

## HTTP-106 — POST /api/frequencia — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-106 |
| module | frequencia |
| functionality | POST /api/frequencia — create |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/frequencia |
| controller | FrequenciaController.create — apps/backend/src/modules/frequencia/frequencia.controller.ts:21 |
| service | apps/backend/src/modules/frequencia/frequencia.service.ts:47 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | frequencias |
| database_operations | frequencia.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | frequencias; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/frequencia/frequencia.controller.ts:21 ; apps/backend/src/modules/frequencia/frequencia.service.ts:47 |
| status | NAO_VALIDADO |

## HTTP-107 — PUT /api/frequencia/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-107 |
| module | frequencia |
| functionality | PUT /api/frequencia/:id — update |
| entry_point | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:33 handleUpdateFrequencia |
| frontend_component | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx |
| trigger_event | handleUpdateFrequencia |
| validation | Body: any |
| api_endpoint | PUT /api/frequencia/:id |
| controller | FrequenciaController.update — apps/backend/src/modules/frequencia/frequencia.controller.ts:26 |
| service | apps/backend/src/modules/frequencia/frequencia.service.ts:51 update |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | frequencias |
| database_operations | frequencia.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | frequencias; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/frequencia/frequencia.controller.ts:26 ; apps/backend/src/modules/frequencia/frequencia.service.ts:51 |
| status | NAO_VALIDADO |

## HTTP-108 — POST /api/ia/resumir-sessao/:prontuarioId — resumirSessao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-108 |
| module | ia |
| functionality | POST /api/ia/resumir-sessao/:prontuarioId — resumirSessao |
| entry_point | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:199 res |
| frontend_component | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/ia/resumir-sessao/:prontuarioId |
| controller | IaController.resumirSessao — apps/backend/src/modules/ia/ia.controller.ts:11 |
| service | apps/backend/src/modules/ia/ia.service.ts:19 resumirSessao |
| business_rules | Regras e exceções no controller/service citados; 'Prontuário não encontrado'); ; `Erro na chamada ao microserviço de IA: ${response.statusText}`); |
| database_tables | prontuarios |
| database_operations | prontuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | prontuarios; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ia/ia.controller.ts:11 ; apps/backend/src/modules/ia/ia.service.ts:19 |
| status | NAO_VALIDADO |

## HTTP-109 — POST /api/ia/resumir-notas — resumirNotas

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-109 |
| module | ia |
| functionality | POST /api/ia/resumir-notas — resumirNotas |
| entry_point | apps/frontend/src/components/pages/ia-page.tsx:80 res |
| frontend_component | apps/frontend/src/components/pages/ia-page.tsx |
| trigger_event | res |
| validation | Body: { notas: string } |
| api_endpoint | POST /api/ia/resumir-notas |
| controller | IaController.resumirNotas — apps/backend/src/modules/ia/ia.controller.ts:17 |
| service | apps/backend/src/modules/ia/ia.service.ts:63 resumirNotas |
| business_rules | Regras e exceções no controller/service citados; `Erro na chamada ao microserviço de IA: ${response.statusText}`); |
| database_tables | Sem acesso Prisma identificado / serviço externo |
| database_operations | N/A ou operação indireta não inferida |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | ; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ia/ia.controller.ts:17 ; apps/backend/src/modules/ia/ia.service.ts:63 |
| status | NAO_VALIDADO |

## HTTP-110 — POST /api/ia/plano-terapeutico/:pacienteId — sugerirPlano

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-110 |
| module | ia |
| functionality | POST /api/ia/plano-terapeutico/:pacienteId — sugerirPlano |
| entry_point | apps/frontend/src/components/pages/ia-page.tsx:88 res |
| frontend_component | apps/frontend/src/components/pages/ia-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/ia/plano-terapeutico/:pacienteId |
| controller | IaController.sugerirPlano — apps/backend/src/modules/ia/ia.controller.ts:23 |
| service | apps/backend/src/modules/ia/ia.service.ts:88 sugerirPlanoTerapeutico |
| business_rules | Regras e exceções no controller/service citados; 'Paciente não encontrado'); ; `Erro na chamada ao microserviço de IA: ${response.statusText}`); |
| database_tables | pacientes |
| database_operations | paciente.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ia/ia.controller.ts:23 ; apps/backend/src/modules/ia/ia.service.ts:88 |
| status | NAO_VALIDADO |

## HTTP-111 — POST /api/ia/gerar-laudo/:pacienteId — gerarLaudo

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-111 |
| module | ia |
| functionality | POST /api/ia/gerar-laudo/:pacienteId — gerarLaudo |
| entry_point | apps/frontend/src/components/pages/ia-page.tsx:96 res |
| frontend_component | apps/frontend/src/components/pages/ia-page.tsx |
| trigger_event | res |
| validation | Body: { tipoLaudo: string } |
| api_endpoint | POST /api/ia/gerar-laudo/:pacienteId |
| controller | IaController.gerarLaudo — apps/backend/src/modules/ia/ia.controller.ts:29 |
| service | apps/backend/src/modules/ia/ia.service.ts:138 gerarLaudo |
| business_rules | Regras e exceções no controller/service citados; 'Paciente não encontrado'); ; `Erro na chamada ao microserviço de IA: ${response.statusText}`); |
| database_tables | pacientes |
| database_operations | paciente.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ia/ia.controller.ts:29 ; apps/backend/src/modules/ia/ia.service.ts:138 |
| status | NAO_VALIDADO |

## HTTP-112 — POST /api/ia/analisar-evolucao/:pacienteId — analisarEvolucao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-112 |
| module | ia |
| functionality | POST /api/ia/analisar-evolucao/:pacienteId — analisarEvolucao |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/ia/analisar-evolucao/:pacienteId |
| controller | IaController.analisarEvolucao — apps/backend/src/modules/ia/ia.controller.ts:35 |
| service | apps/backend/src/modules/ia/ia.service.ts:190 analisarEvolucao |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | evolucoes, frequencias |
| database_operations | evolucao.findMany, frequencia.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | evolucoes, frequencias; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ia/ia.controller.ts:35 ; apps/backend/src/modules/ia/ia.service.ts:190 |
| status | NAO_VALIDADO |

## HTTP-113 — POST /api/ia/sugerir-atividades — sugerirAtividades

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-113 |
| module | ia |
| functionality | POST /api/ia/sugerir-atividades — sugerirAtividades |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: { objetivo: string; idade: number } |
| api_endpoint | POST /api/ia/sugerir-atividades |
| controller | IaController.sugerirAtividades — apps/backend/src/modules/ia/ia.controller.ts:41 |
| service | apps/backend/src/modules/ia/ia.service.ts:252 sugerirAtividades |
| business_rules | Regras e exceções no controller/service citados; `Erro na chamada ao microserviço de IA: ${response.statusText}`); |
| database_tables | Sem acesso Prisma identificado / serviço externo |
| database_operations | N/A ou operação indireta não inferida |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | ; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ia/ia.controller.ts:41 ; apps/backend/src/modules/ia/ia.service.ts:252 |
| status | NAO_VALIDADO |

## HTTP-114 — POST /api/ia/chat/:pacienteId — chat

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-114 |
| module | ia |
| functionality | POST /api/ia/chat/:pacienteId — chat |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: { pergunta: string } |
| api_endpoint | POST /api/ia/chat/:pacienteId |
| controller | IaController.chat — apps/backend/src/modules/ia/ia.controller.ts:47 |
| service | apps/backend/src/modules/ia/ia.service.ts:273 chatContexto |
| business_rules | Regras e exceções no controller/service citados; `Erro na chamada ao microserviço de IA: ${response.statusText}`); |
| database_tables | pacientes |
| database_operations | paciente.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ia/ia.controller.ts:47 ; apps/backend/src/modules/ia/ia.service.ts:273 |
| status | NAO_VALIDADO |

## HTTP-115 — GET /api/laudos — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-115 |
| module | laudos |
| functionality | GET /api/laudos — findAll |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/laudos |
| controller | LaudosController.findAll — apps/backend/src/modules/laudos/laudos.controller.ts:11 |
| service | apps/backend/src/modules/laudos/laudos.service.ts:8 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | laudos |
| database_operations | laudo.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | laudos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:11 ; apps/backend/src/modules/laudos/laudos.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-116 — GET /api/laudos/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-116 |
| module | laudos |
| functionality | GET /api/laudos/paciente/:id — findByPaciente |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/laudos/paciente/:id |
| controller | LaudosController.findByPaciente — apps/backend/src/modules/laudos/laudos.controller.ts:16 |
| service | apps/backend/src/modules/laudos/laudos.service.ts:17 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | laudos |
| database_operations | laudo.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | laudos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:16 ; apps/backend/src/modules/laudos/laudos.service.ts:17 |
| status | NAO_VALIDADO |

## HTTP-117 — POST /api/laudos — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-117 |
| module | laudos |
| functionality | POST /api/laudos — create |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/laudos |
| controller | LaudosController.create — apps/backend/src/modules/laudos/laudos.controller.ts:21 |
| service | apps/backend/src/modules/laudos/laudos.service.ts:24 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | laudos |
| database_operations | laudo.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | laudos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:21 ; apps/backend/src/modules/laudos/laudos.service.ts:24 |
| status | NAO_VALIDADO |

## HTTP-118 — PUT /api/laudos/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-118 |
| module | laudos |
| functionality | PUT /api/laudos/:id — update |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | PUT /api/laudos/:id |
| controller | LaudosController.update — apps/backend/src/modules/laudos/laudos.controller.ts:26 |
| service | apps/backend/src/modules/laudos/laudos.service.ts:28 update |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | laudos |
| database_operations | laudo.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | laudos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:26 ; apps/backend/src/modules/laudos/laudos.service.ts:28 |
| status | NAO_VALIDADO |

## HTTP-119 — DELETE /api/laudos/:id — delete

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-119 |
| module | laudos |
| functionality | DELETE /api/laudos/:id — delete |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/laudos/:id |
| controller | LaudosController.delete — apps/backend/src/modules/laudos/laudos.controller.ts:31 |
| service | apps/backend/src/modules/laudos/laudos.service.ts:35 delete |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | laudos |
| database_operations | laudo.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | laudos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:31 ; apps/backend/src/modules/laudos/laudos.service.ts:35 |
| status | NAO_VALIDADO |

## HTTP-120 — GET /api/laudos/modelos — findAllModelos

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-120 |
| module | laudos |
| functionality | GET /api/laudos/modelos — findAllModelos |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/laudos/modelos |
| controller | LaudosController.findAllModelos — apps/backend/src/modules/laudos/laudos.controller.ts:36 |
| service | apps/backend/src/modules/laudos/laudos.service.ts:42 findAllModelos |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | modelos_laudo |
| database_operations | modeloLaudo.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | modelos_laudo; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:36 ; apps/backend/src/modules/laudos/laudos.service.ts:42 |
| status | NAO_VALIDADO |

## HTTP-121 — POST /api/laudos/modelos — createModelo

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-121 |
| module | laudos |
| functionality | POST /api/laudos/modelos — createModelo |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/laudos/modelos |
| controller | LaudosController.createModelo — apps/backend/src/modules/laudos/laudos.controller.ts:41 |
| service | apps/backend/src/modules/laudos/laudos.service.ts:48 createModelo |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | modelos_laudo |
| database_operations | modeloLaudo.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | modelos_laudo; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/laudos/laudos.controller.ts:41 ; apps/backend/src/modules/laudos/laudos.service.ts:48 |
| status | NAO_VALIDADO |

## HTTP-122 — GET /api/materiais — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-122 |
| module | materiais |
| functionality | GET /api/materiais — findAll |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/materiais |
| controller | MateriaisController.findAll — apps/backend/src/modules/materiais/materiais.controller.ts:11 |
| service | apps/backend/src/modules/materiais/materiais.service.ts:8 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | materiais |
| database_operations | material.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | materiais; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/materiais/materiais.controller.ts:11 ; apps/backend/src/modules/materiais/materiais.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-123 — POST /api/materiais — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-123 |
| module | materiais |
| functionality | POST /api/materiais — create |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/materiais |
| controller | MateriaisController.create — apps/backend/src/modules/materiais/materiais.controller.ts:16 |
| service | apps/backend/src/modules/materiais/materiais.service.ts:14 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | materiais |
| database_operations | material.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | materiais; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/materiais/materiais.controller.ts:16 ; apps/backend/src/modules/materiais/materiais.service.ts:14 |
| status | NAO_VALIDADO |

## HTTP-124 — PUT /api/materiais/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-124 |
| module | materiais |
| functionality | PUT /api/materiais/:id — update |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | PUT /api/materiais/:id |
| controller | MateriaisController.update — apps/backend/src/modules/materiais/materiais.controller.ts:21 |
| service | apps/backend/src/modules/materiais/materiais.service.ts:18 update |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | materiais |
| database_operations | material.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | materiais; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/materiais/materiais.controller.ts:21 ; apps/backend/src/modules/materiais/materiais.service.ts:18 |
| status | NAO_VALIDADO |

## HTTP-125 — DELETE /api/materiais/:id — delete

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-125 |
| module | materiais |
| functionality | DELETE /api/materiais/:id — delete |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/materiais/:id |
| controller | MateriaisController.delete — apps/backend/src/modules/materiais/materiais.controller.ts:26 |
| service | apps/backend/src/modules/materiais/materiais.service.ts:25 delete |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | materiais |
| database_operations | material.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | materiais; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/materiais/materiais.controller.ts:26 ; apps/backend/src/modules/materiais/materiais.service.ts:25 |
| status | NAO_VALIDADO |

## HTTP-126 — GET /api/notificacoes/usuario/:usuarioId — findByUsuario

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-126 |
| module | notificacoes |
| functionality | GET /api/notificacoes/usuario/:usuarioId — findByUsuario |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/notificacoes/usuario/:usuarioId |
| controller | NotificacoesController.findByUsuario — apps/backend/src/modules/notificacoes/notificacoes.controller.ts:12 |
| service | apps/backend/src/modules/notificacoes/notificacoes.service.ts:8 findByUsuario |
| business_rules | Regras e exceções no controller/service citados; ); |
| database_tables | notificacoes |
| database_operations | notificacao.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | notificacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/notificacoes/notificacoes.controller.ts:12 ; apps/backend/src/modules/notificacoes/notificacoes.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-127 — POST /api/notificacoes — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-127 |
| module | notificacoes |
| functionality | POST /api/notificacoes — create |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | POST /api/notificacoes |
| controller | NotificacoesController.create — apps/backend/src/modules/notificacoes/notificacoes.controller.ts:18 |
| service | apps/backend/src/modules/notificacoes/notificacoes.service.ts:15 create |
| business_rules | Regras e exceções no controller/service citados; ); |
| database_tables | notificacoes |
| database_operations | notificacao.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | notificacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/notificacoes/notificacoes.controller.ts:18 ; apps/backend/src/modules/notificacoes/notificacoes.service.ts:15 |
| status | NAO_VALIDADO |

## HTTP-128 — PUT /api/notificacoes/:id/lida — markAsRead

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-128 |
| module | notificacoes |
| functionality | PUT /api/notificacoes/:id/lida — markAsRead |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | PUT /api/notificacoes/:id/lida |
| controller | NotificacoesController.markAsRead — apps/backend/src/modules/notificacoes/notificacoes.controller.ts:24 |
| service | apps/backend/src/modules/notificacoes/notificacoes.service.ts:19 markAsRead |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | notificacoes |
| database_operations | notificacao.updateMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | notificacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/notificacoes/notificacoes.controller.ts:24 ; apps/backend/src/modules/notificacoes/notificacoes.service.ts:19 |
| status | NAO_VALIDADO |

## HTTP-129 — PUT /api/notificacoes/usuario/:usuarioId/ler-tudo — markAllAsRead

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-129 |
| module | notificacoes |
| functionality | PUT /api/notificacoes/usuario/:usuarioId/ler-tudo — markAllAsRead |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | PUT /api/notificacoes/usuario/:usuarioId/ler-tudo |
| controller | NotificacoesController.markAllAsRead — apps/backend/src/modules/notificacoes/notificacoes.controller.ts:29 |
| service | apps/backend/src/modules/notificacoes/notificacoes.service.ts:26 markAllAsRead |
| business_rules | Regras e exceções no controller/service citados; ); |
| database_tables | notificacoes |
| database_operations | notificacao.updateMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | notificacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/notificacoes/notificacoes.controller.ts:29 ; apps/backend/src/modules/notificacoes/notificacoes.service.ts:26 |
| status | NAO_VALIDADO |

## HTTP-130 — POST /api/pacientes — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-130 |
| module | pacientes |
| functionality | POST /api/pacientes — create |
| entry_point | apps/frontend/src/components/pages/pacientes-page.tsx:63 handleCreatePaciente |
| frontend_component | apps/frontend/src/components/pages/pacientes-page.tsx |
| trigger_event | handleCreatePaciente |
| validation | Body: CreatePacienteDto |
| api_endpoint | POST /api/pacientes |
| controller | PacientesController.create — apps/backend/src/modules/pacientes/pacientes.controller.ts:30 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:12 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | pacientes |
| database_operations | paciente.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:30 ; apps/backend/src/modules/pacientes/pacientes.service.ts:12 |
| status | NAO_VALIDADO |

## HTTP-131 — GET /api/pacientes — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-131 |
| module | pacientes |
| functionality | GET /api/pacientes — findAll |
| entry_point | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:83 AgendamentoModal; apps/frontend/src/components/pages/arquivos-page.tsx:48 [resArquivos, resPacientes]; apps/frontend/src/components/pages/contratos-page.tsx:74 res; apps/frontend/src/components/pages/escolar-page.tsx:57 [resEscolar, resPacientes]; apps/frontend/src/components/pages/ia-page.tsx:58 IaPage; apps/frontend/src/components/pages/pacientes-page.tsx:32 res; apps/frontend/src/components/pages/prontuarios-page.tsx:82 res |
| frontend_component | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx; apps/frontend/src/components/pages/arquivos-page.tsx; apps/frontend/src/components/pages/contratos-page.tsx; apps/frontend/src/components/pages/escolar-page.tsx; apps/frontend/src/components/pages/ia-page.tsx; apps/frontend/src/components/pages/pacientes-page.tsx; apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | AgendamentoModal; IaPage; [resArquivos, resPacientes]; [resEscolar, resPacientes]; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/pacientes |
| controller | PacientesController.findAll — apps/backend/src/modules/pacientes/pacientes.controller.ts:36 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:33 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | pacientes |
| database_operations | paciente.count, paciente.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | pacientes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:36 ; apps/backend/src/modules/pacientes/pacientes.service.ts:33 |
| status | NAO_VALIDADO |

## HTTP-132 — GET /api/pacientes/:id — findOne

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-132 |
| module | pacientes |
| functionality | GET /api/pacientes/:id — findOne |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:102 [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; apps/frontend/src/components/pages/prontuarios-page.tsx:86 linked |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx; apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; linked |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/pacientes/:id |
| controller | PacientesController.findOne — apps/backend/src/modules/pacientes/pacientes.controller.ts:42 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:98 findOne |
| business_rules | Regras e exceções no controller/service citados; `Paciente ${id} não encontrado`); |
| database_tables | pacientes |
| database_operations | paciente.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | pacientes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:42 ; apps/backend/src/modules/pacientes/pacientes.service.ts:98 |
| status | NAO_VALIDADO |

## HTTP-133 — PUT /api/pacientes/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-133 |
| module | pacientes |
| functionality | PUT /api/pacientes/:id — update |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: UpdatePacienteDto |
| api_endpoint | PUT /api/pacientes/:id |
| controller | PacientesController.update — apps/backend/src/modules/pacientes/pacientes.controller.ts:48 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:129 update; apps/backend/src/modules/pacientes/pacientes.service.ts:98 findOne |
| business_rules | Regras e exceções no controller/service citados; `Paciente ${id} não encontrado`); |
| database_tables | pacientes |
| database_operations | paciente.findUnique, paciente.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:48 ; apps/backend/src/modules/pacientes/pacientes.service.ts:129 ; apps/backend/src/modules/pacientes/pacientes.service.ts:98 |
| status | NAO_VALIDADO |

## HTTP-134 — DELETE /api/pacientes/:id — remove

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-134 |
| module | pacientes |
| functionality | DELETE /api/pacientes/:id — remove |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/pacientes/:id |
| controller | PacientesController.remove — apps/backend/src/modules/pacientes/pacientes.controller.ts:57 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:145 remove; apps/backend/src/modules/pacientes/pacientes.service.ts:98 findOne |
| business_rules | Regras e exceções no controller/service citados; `Paciente ${id} não encontrado`); |
| database_tables | pacientes |
| database_operations | paciente.findUnique, paciente.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:57 ; apps/backend/src/modules/pacientes/pacientes.service.ts:145 ; apps/backend/src/modules/pacientes/pacientes.service.ts:98 |
| status | NAO_VALIDADO |

## HTTP-135 — POST /api/pacientes/:id/foto — uploadFoto

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-135 |
| module | pacientes |
| functionality | POST /api/pacientes/:id/foto — uploadFoto |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | POST /api/pacientes/:id/foto |
| controller | PacientesController.uploadFoto — apps/backend/src/modules/pacientes/pacientes.controller.ts:64 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:153 updateFoto |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | pacientes |
| database_operations | paciente.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:64 ; apps/backend/src/modules/pacientes/pacientes.service.ts:153 |
| status | NAO_VALIDADO |

## HTTP-136 — GET /api/pacientes/:id/prontuarios — getProntuarios

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-136 |
| module | pacientes |
| functionality | GET /api/pacientes/:id/prontuarios — getProntuarios |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/pacientes/:id/prontuarios |
| controller | PacientesController.getProntuarios — apps/backend/src/modules/pacientes/pacientes.controller.ts:93 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:160 getProntuarios |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | prontuarios |
| database_operations | prontuario.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | prontuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:93 ; apps/backend/src/modules/pacientes/pacientes.service.ts:160 |
| status | NAO_VALIDADO |

## HTTP-137 — GET /api/pacientes/:id/agendamentos — getAgendamentos

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-137 |
| module | pacientes |
| functionality | GET /api/pacientes/:id/agendamentos — getAgendamentos |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:103 [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx |
| trigger_event | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/pacientes/:id/agendamentos |
| controller | PacientesController.getAgendamentos — apps/backend/src/modules/pacientes/pacientes.controller.ts:99 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:168 getAgendamentos |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos |
| database_operations | agendamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:99 ; apps/backend/src/modules/pacientes/pacientes.service.ts:168 |
| status | NAO_VALIDADO |

## HTTP-138 — GET /api/pacientes/:id/evolucao — getEvolucao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-138 |
| module | pacientes |
| functionality | GET /api/pacientes/:id/evolucao — getEvolucao |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/pacientes/:id/evolucao |
| controller | PacientesController.getEvolucao — apps/backend/src/modules/pacientes/pacientes.controller.ts:105 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:180 getEvolucao |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | evolucoes |
| database_operations | evolucao.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | evolucoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:105 ; apps/backend/src/modules/pacientes/pacientes.service.ts:180 |
| status | NAO_VALIDADO |

## HTTP-139 — GET /api/pacientes/:id/financeiro — getFinanceiro

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-139 |
| module | pacientes |
| functionality | GET /api/pacientes/:id/financeiro — getFinanceiro |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:105 [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx |
| trigger_event | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/pacientes/:id/financeiro |
| controller | PacientesController.getFinanceiro — apps/backend/src/modules/pacientes/pacientes.controller.ts:111 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:187 getFinanceiro |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:111 ; apps/backend/src/modules/pacientes/pacientes.service.ts:187 |
| status | NAO_VALIDADO |

## HTTP-140 — GET /api/pacientes/:id/timeline — getTimeline

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-140 |
| module | pacientes |
| functionality | GET /api/pacientes/:id/timeline — getTimeline |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/pacientes/:id/timeline |
| controller | PacientesController.getTimeline — apps/backend/src/modules/pacientes/pacientes.controller.ts:117 |
| service | apps/backend/src/modules/pacientes/pacientes.service.ts:194 getTimeline |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | arquivos, avaliacoes, laudos, prontuarios |
| database_operations | arquivo.findMany, avaliacao.findMany, laudo.findMany, prontuario.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | arquivos, avaliacoes, laudos, prontuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/pacientes/pacientes.controller.ts:117 ; apps/backend/src/modules/pacientes/pacientes.service.ts:194 |
| status | NAO_VALIDADO |

## HTTP-141 — GET /api/plano-terapeutico/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-141 |
| module | plano-terapeutico |
| functionality | GET /api/plano-terapeutico/paciente/:id — findByPaciente |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:108 [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; apps/frontend/src/components/pages/prontuarios-page.tsx:135 res |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx; apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/plano-terapeutico/paciente/:id |
| controller | PlanoTerapeuticoController.findByPaciente — apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:7 |
| service | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:6 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | planos_terapeuticos |
| database_operations | planoTerapeutico.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | planos_terapeuticos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:7 ; apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:6 |
| status | NAO_VALIDADO |

## HTTP-142 — POST /api/plano-terapeutico — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-142 |
| module | plano-terapeutico |
| functionality | POST /api/plano-terapeutico — create |
| entry_point | apps/frontend/src/components/pages/prontuarios-page.tsx:180 created |
| frontend_component | apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | created |
| validation | Body: any |
| api_endpoint | POST /api/plano-terapeutico |
| controller | PlanoTerapeuticoController.create — apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:8 |
| service | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:7 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | planos_terapeuticos |
| database_operations | planoTerapeutico.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | planos_terapeuticos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:8 ; apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:7 |
| status | NAO_VALIDADO |

## HTTP-143 — POST /api/plano-terapeutico/:planoId/metas — addMeta

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-143 |
| module | plano-terapeutico |
| functionality | POST /api/plano-terapeutico/:planoId/metas — addMeta |
| entry_point | apps/frontend/src/components/pages/prontuarios-page.tsx:185 response |
| frontend_component | apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | response |
| validation | Body: any |
| api_endpoint | POST /api/plano-terapeutico/:planoId/metas |
| controller | PlanoTerapeuticoController.addMeta — apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:9 |
| service | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:12 addMeta |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | metas_terapeuticas |
| database_operations | metaTerapeutica.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | metas_terapeuticas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:9 ; apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:12 |
| status | NAO_VALIDADO |

## HTTP-144 — PATCH /api/plano-terapeutico/metas/:id/progresso — updateMeta

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-144 |
| module | plano-terapeutico |
| functionality | PATCH /api/plano-terapeutico/metas/:id/progresso — updateMeta |
| entry_point | apps/frontend/src/components/pages/prontuarios-page.tsx:194 response |
| frontend_component | apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | response |
| validation | Body: { progresso: number; nota?: string } |
| api_endpoint | PATCH /api/plano-terapeutico/metas/:id/progresso |
| controller | PlanoTerapeuticoController.updateMeta — apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:10 |
| service | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:8 updateMeta |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | historico_progresso, metas_terapeuticas |
| database_operations | historicoProgresso.create, metaTerapeutica.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | historico_progresso, metas_terapeuticas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts:10 ; apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-145 — POST /api/ponto/bater — baterPonto

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-145 |
| module | ponto |
| functionality | POST /api/ponto/bater — baterPonto |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:237 res |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | res |
| validation | Body: { latitude?: number; longitude?: number; fotoAuditoriaBase64?: string } |
| api_endpoint | POST /api/ponto/bater |
| controller | PontoController.baterPonto — apps/backend/src/modules/ponto/ponto.controller.ts:14 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:10 getStartOfDay; apps/backend/src/modules/ponto/ponto.service.ts:16 saveBase64Selfie; apps/backend/src/modules/ponto/ponto.service.ts:34 baterPonto |
| business_rules | Regras e exceções no controller/service citados; 'Você já registrou a entrada e a saída hoje. Solicite um ajuste de ponto se necessário.'); |
| database_tables | registros_ponto |
| database_operations | registroPonto.create, registroPonto.findFirst, registroPonto.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | registros_ponto; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:14 ; apps/backend/src/modules/ponto/ponto.service.ts:34 ; apps/backend/src/modules/ponto/ponto.service.ts:10 ; apps/backend/src/modules/ponto/ponto.service.ts:16 |
| status | NAO_VALIDADO |

## HTTP-146 — GET /api/ponto/me — getMe

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-146 |
| module | ponto |
| functionality | GET /api/ponto/me — getMe |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:136 res |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/ponto/me |
| controller | PontoController.getMe — apps/backend/src/modules/ponto/ponto.controller.ts:23 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:86 getMe |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | registros_ponto |
| database_operations | registroPonto.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | registros_ponto; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:23 ; apps/backend/src/modules/ponto/ponto.service.ts:86 |
| status | NAO_VALIDADO |

## HTTP-147 — POST /api/ponto/solicitar-ajuste — solicitarAjuste

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-147 |
| module | ponto |
| functionality | POST /api/ponto/solicitar-ajuste — solicitarAjuste |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:268 handleSolicitarAjuste |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | handleSolicitarAjuste |
| validation | Body: { dia: string; entradaSol?: string; saidaSol?: string; justificativa?: string } |
| api_endpoint | POST /api/ponto/solicitar-ajuste |
| controller | PontoController.solicitarAjuste — apps/backend/src/modules/ponto/ponto.controller.ts:29 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:100 solicitarAjuste |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | registros_ponto |
| database_operations | registroPonto.create, registroPonto.findFirst, registroPonto.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | registros_ponto; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:29 ; apps/backend/src/modules/ponto/ponto.service.ts:100 |
| status | NAO_VALIDADO |

## HTTP-148 — GET /api/ponto/admin/todos — adminGetTodos

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-148 |
| module | ponto |
| functionality | GET /api/ponto/admin/todos — adminGetTodos |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:169 res |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/ponto/admin/todos |
| controller | PontoController.adminGetTodos — apps/backend/src/modules/ponto/ponto.controller.ts:46 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:146 adminGetTodos |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); |
| database_tables | registros_ponto |
| database_operations | registroPonto.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | registros_ponto; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:46 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:146 |
| status | NAO_VALIDADO |

## HTTP-149 — GET /api/ponto/admin/solicitacoes — adminGetSolicitacoes

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-149 |
| module | ponto |
| functionality | GET /api/ponto/admin/solicitacoes — adminGetSolicitacoes |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:147 [resRequests, resHolidays, resUsers] |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | [resRequests, resHolidays, resUsers] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/ponto/admin/solicitacoes |
| controller | PontoController.adminGetSolicitacoes — apps/backend/src/modules/ponto/ponto.controller.ts:57 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:175 adminGetSolicitacoes |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); |
| database_tables | registros_ponto |
| database_operations | registroPonto.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | registros_ponto; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:57 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:175 |
| status | NAO_VALIDADO |

## HTTP-150 — POST /api/ponto/admin/avaliar-ajuste/:id — adminAvaliarAjuste

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-150 |
| module | ponto |
| functionality | POST /api/ponto/admin/avaliar-ajuste/:id — adminAvaliarAjuste |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:283 handleAvaliarSolicitacao |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | handleAvaliarSolicitacao |
| validation | Body: { aprovado: boolean } |
| api_endpoint | POST /api/ponto/admin/avaliar-ajuste/:id |
| controller | PontoController.adminAvaliarAjuste — apps/backend/src/modules/ponto/ponto.controller.ts:64 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:192 adminAvaliarAjuste |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); ; 'Registro de ponto não encontrado'); |
| database_tables | registros_ponto |
| database_operations | registroPonto.findUnique, registroPonto.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | registros_ponto; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:64 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:192 |
| status | NAO_VALIDADO |

## HTTP-151 — PUT /api/ponto/admin/usuario/:userId/horarios — adminUpdateHorarios

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-151 |
| module | ponto |
| functionality | PUT /api/ponto/admin/usuario/:userId/horarios — adminUpdateHorarios |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:299 handleSaveSchedule |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | handleSaveSchedule |
| validation | Body: { horariosTrabalho: any; custoValeTransporte?: number } |
| api_endpoint | PUT /api/ponto/admin/usuario/:userId/horarios |
| controller | PontoController.adminUpdateHorarios — apps/backend/src/modules/ponto/ponto.controller.ts:75 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:218 adminUpdateHorarios |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); |
| database_tables | usuarios |
| database_operations | usuario.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:75 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:218 |
| status | NAO_VALIDADO |

## HTTP-152 — GET /api/ponto/admin/feriados — adminGetFeriados

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-152 |
| module | ponto |
| functionality | GET /api/ponto/admin/feriados — adminGetFeriados |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:148 [resRequests, resHolidays, resUsers] |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | [resRequests, resHolidays, resUsers] |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/ponto/admin/feriados |
| controller | PontoController.adminGetFeriados — apps/backend/src/modules/ponto/ponto.controller.ts:86 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:233 getFeriados |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); |
| database_tables | feriados |
| database_operations | feriado.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | feriados; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:86 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:233 |
| status | NAO_VALIDADO |

## HTTP-153 — POST /api/ponto/admin/feriados — adminCreateFeriado

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-153 |
| module | ponto |
| functionality | POST /api/ponto/admin/feriados — adminCreateFeriado |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:319 handleCreateHoliday |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | handleCreateHoliday |
| validation | Body: { data: string; descricao: string } |
| api_endpoint | POST /api/ponto/admin/feriados |
| controller | PontoController.adminCreateFeriado — apps/backend/src/modules/ponto/ponto.controller.ts:93 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:239 createFeriado |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); ; 'Feriado já cadastrado nesta data'); |
| database_tables | feriados |
| database_operations | feriado.create, feriado.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | feriados; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:93 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:239 |
| status | NAO_VALIDADO |

## HTTP-154 — DELETE /api/ponto/admin/feriados/:id — adminDeleteFeriado

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-154 |
| module | ponto |
| functionality | DELETE /api/ponto/admin/feriados/:id — adminDeleteFeriado |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:335 handleDeleteHoliday |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | handleDeleteHoliday |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/ponto/admin/feriados/:id |
| controller | PontoController.adminDeleteFeriado — apps/backend/src/modules/ponto/ponto.controller.ts:103 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:255 deleteFeriado |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); |
| database_tables | feriados |
| database_operations | feriado.delete |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | feriados; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:103 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:255 |
| status | NAO_VALIDADO |

## HTTP-155 — POST /api/ponto/admin/lancar-transporte — adminLancarTransporte

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-155 |
| module | ponto |
| functionality | POST /api/ponto/admin/lancar-transporte — adminLancarTransporte |
| entry_point | apps/frontend/src/components/pages/ponto-page.tsx:381 res |
| frontend_component | apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | res |
| validation | Body: { mesReferencia: string; diasUteis: number; colaboradorIds: string[] } |
| api_endpoint | POST /api/ponto/admin/lancar-transporte |
| controller | PontoController.adminLancarTransporte — apps/backend/src/modules/ponto/ponto.controller.ts:110 |
| service | apps/backend/src/modules/ponto/ponto.service.ts:262 adminLancarTransporte |
| business_rules | Regras e exceções no controller/service citados; 'Acesso restrito para administradores.'); |
| database_tables | lancamentos, usuarios |
| database_operations | lancamento.create, usuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | lancamentos, usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/ponto/ponto.controller.ts:110 ; apps/backend/src/modules/ponto/ponto.controller.ts:120 ; apps/backend/src/modules/ponto/ponto.service.ts:262 |
| status | NAO_VALIDADO |

## HTTP-156 — GET /api/profissionais — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-156 |
| module | profissionais |
| functionality | GET /api/profissionais — findAll |
| entry_point | apps/frontend/src/components/pages/agenda-page.tsx:62 [profsRes, waitRes]; apps/frontend/src/components/pages/financeiro-page.tsx:154 [resUsers, resProfs]; apps/frontend/src/components/pages/portal-dashboard-page.tsx:147 res; apps/frontend/src/components/pages/profissionais-page.tsx:48 res; apps/frontend/src/components/pages/salas-page.tsx:39 [salasRes, profsRes] |
| frontend_component | apps/frontend/src/components/pages/agenda-page.tsx; apps/frontend/src/components/pages/financeiro-page.tsx; apps/frontend/src/components/pages/portal-dashboard-page.tsx; apps/frontend/src/components/pages/profissionais-page.tsx; apps/frontend/src/components/pages/salas-page.tsx |
| trigger_event | [profsRes, waitRes]; [resUsers, resProfs]; [salasRes, profsRes]; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/profissionais |
| controller | ProfissionaisController.findAll — apps/backend/src/modules/profissionais/profissionais.controller.ts:12 |
| service | apps/backend/src/modules/profissionais/profissionais.service.ts:9 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | profissionais |
| database_operations | profissional.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | profissionais; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/profissionais/profissionais.controller.ts:12 ; apps/backend/src/modules/profissionais/profissionais.service.ts:9 |
| status | NAO_VALIDADO |

## HTTP-157 — GET /api/profissionais/:id — findOne

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-157 |
| module | profissionais |
| functionality | GET /api/profissionais/:id — findOne |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/profissionais/:id |
| controller | ProfissionaisController.findOne — apps/backend/src/modules/profissionais/profissionais.controller.ts:16 |
| service | apps/backend/src/modules/profissionais/profissionais.service.ts:54 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Profissional não encontrado'); |
| database_tables | profissionais |
| database_operations | profissional.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | profissionais; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/profissionais/profissionais.controller.ts:16 ; apps/backend/src/modules/profissionais/profissionais.service.ts:54 |
| status | NAO_VALIDADO |

## HTTP-158 — POST /api/profissionais — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-158 |
| module | profissionais |
| functionality | POST /api/profissionais — create |
| entry_point | apps/frontend/src/components/pages/profissionais-page.tsx:151 handleCreateProf |
| frontend_component | apps/frontend/src/components/pages/profissionais-page.tsx |
| trigger_event | handleCreateProf |
| validation | Body: any |
| api_endpoint | POST /api/profissionais |
| controller | ProfissionaisController.create — apps/backend/src/modules/profissionais/profissionais.controller.ts:17 |
| service | apps/backend/src/modules/profissionais/profissionais.service.ts:68 create |
| business_rules | Regras e exceções no controller/service citados; 'Email já cadastrado no sistema.'); |
| database_tables | profissionais, usuarios |
| database_operations | profissional.create, usuario.create, usuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | profissionais, usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/profissionais/profissionais.controller.ts:17 ; apps/backend/src/modules/profissionais/profissionais.service.ts:68 |
| status | NAO_VALIDADO |

## HTTP-159 — PUT /api/profissionais/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-159 |
| module | profissionais |
| functionality | PUT /api/profissionais/:id — update |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | PUT /api/profissionais/:id |
| controller | ProfissionaisController.update — apps/backend/src/modules/profissionais/profissionais.controller.ts:18 |
| service | apps/backend/src/modules/profissionais/profissionais.service.ts:156 update; apps/backend/src/modules/profissionais/profissionais.service.ts:54 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Profissional não encontrado'); ; 'Profissional não encontrado'); |
| database_tables | profissionais, usuarios |
| database_operations | profissional.findUnique, profissional.update, usuario.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | profissionais, usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/profissionais/profissionais.controller.ts:18 ; apps/backend/src/modules/profissionais/profissionais.service.ts:156 ; apps/backend/src/modules/profissionais/profissionais.service.ts:54 |
| status | NAO_VALIDADO |

## HTTP-160 — GET /api/profissionais/:id/agenda — getAgenda

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-160 |
| module | profissionais |
| functionality | GET /api/profissionais/:id/agenda — getAgenda |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/profissionais/:id/agenda |
| controller | ProfissionaisController.getAgenda — apps/backend/src/modules/profissionais/profissionais.controller.ts:20 |
| service | apps/backend/src/modules/profissionais/profissionais.service.ts:173 getAgenda |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos |
| database_operations | agendamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/profissionais/profissionais.controller.ts:20 ; apps/backend/src/modules/profissionais/profissionais.service.ts:173 |
| status | NAO_VALIDADO |

## HTTP-161 — GET /api/prontuarios/paciente/:id — findByPaciente

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-161 |
| module | prontuarios |
| functionality | GET /api/prontuarios/paciente/:id — findByPaciente |
| entry_point | apps/frontend/src/components/pages/portal-dashboard-page.tsx:104 [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; apps/frontend/src/components/pages/prontuarios-page.tsx:120 res |
| frontend_component | apps/frontend/src/components/pages/portal-dashboard-page.tsx; apps/frontend/src/components/pages/prontuarios-page.tsx |
| trigger_event | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes]; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/prontuarios/paciente/:id |
| controller | ProntuariosController.findByPaciente — apps/backend/src/modules/prontuarios/prontuarios.controller.ts:18 |
| service | apps/backend/src/modules/prontuarios/prontuarios.service.ts:8 findByPaciente |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | prontuarios |
| database_operations | prontuario.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | prontuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/prontuarios/prontuarios.controller.ts:18 ; apps/backend/src/modules/prontuarios/prontuarios.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-162 — GET /api/prontuarios/:id — findOne

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-162 |
| module | prontuarios |
| functionality | GET /api/prontuarios/:id — findOne |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/prontuarios/:id |
| controller | ProntuariosController.findOne — apps/backend/src/modules/prontuarios/prontuarios.controller.ts:21 |
| service | apps/backend/src/modules/prontuarios/prontuarios.service.ts:75 findOne |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | prontuarios |
| database_operations | prontuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | prontuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/prontuarios/prontuarios.controller.ts:21 ; apps/backend/src/modules/prontuarios/prontuarios.service.ts:75 |
| status | NAO_VALIDADO |

## HTTP-163 — POST /api/prontuarios — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-163 |
| module | prontuarios |
| functionality | POST /api/prontuarios — create |
| entry_point | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:136 response; apps/frontend/src/lib/offline-sync.ts:48 syncOfflineProntuarios |
| frontend_component | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx; apps/frontend/src/lib/offline-sync.ts |
| trigger_event | response; syncOfflineProntuarios |
| validation | Body: any |
| api_endpoint | POST /api/prontuarios |
| controller | ProntuariosController.create — apps/backend/src/modules/prontuarios/prontuarios.controller.ts:24 |
| service | apps/backend/src/modules/prontuarios/prontuarios.service.ts:20 create |
| business_rules | Regras e exceções no controller/service citados; "Selecione um paciente."); ; "Paciente não encontrado."); ; "Data da sessão inválida."); |
| database_tables | pacientes, profissionais, prontuarios |
| database_operations | paciente.findUnique, profissional.findUnique, prontuario.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | pacientes, profissionais, prontuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/prontuarios/prontuarios.controller.ts:24 ; apps/backend/src/modules/prontuarios/prontuarios.service.ts:20 |
| status | NAO_VALIDADO |

## HTTP-164 — PUT /api/prontuarios/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-164 |
| module | prontuarios |
| functionality | PUT /api/prontuarios/:id — update |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | PUT /api/prontuarios/:id |
| controller | ProntuariosController.update — apps/backend/src/modules/prontuarios/prontuarios.controller.ts:27 |
| service | apps/backend/src/modules/prontuarios/prontuarios.service.ts:71 update |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | prontuarios |
| database_operations | prontuario.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | prontuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/prontuarios/prontuarios.controller.ts:27 ; apps/backend/src/modules/prontuarios/prontuarios.service.ts:71 |
| status | NAO_VALIDADO |

## HTTP-165 — GET /api/relatorios/pacientes — getPacientesReport

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-165 |
| module | relatorios |
| functionality | GET /api/relatorios/pacientes — getPacientesReport |
| entry_point | apps/frontend/src/components/pages/relatorios-page.tsx:69 { data } |
| frontend_component | apps/frontend/src/components/pages/relatorios-page.tsx |
| trigger_event | { data } |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/relatorios/pacientes |
| controller | RelatoriosController.getPacientesReport — apps/backend/src/modules/relatorios/relatorios.controller.ts:11 |
| service | apps/backend/src/modules/relatorios/relatorios.service.ts:8 getPacientesReport |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | pacientes |
| database_operations | paciente.count, paciente.groupBy |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | pacientes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/relatorios/relatorios.controller.ts:11 ; apps/backend/src/modules/relatorios/relatorios.service.ts:8 |
| status | NAO_VALIDADO |

## HTTP-166 — GET /api/relatorios/financeiro — getFinanceiroReport

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-166 |
| module | relatorios |
| functionality | GET /api/relatorios/financeiro — getFinanceiroReport |
| entry_point | apps/frontend/src/components/pages/relatorios-page.tsx:69 { data } |
| frontend_component | apps/frontend/src/components/pages/relatorios-page.tsx |
| trigger_event | { data } |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/relatorios/financeiro |
| controller | RelatoriosController.getFinanceiroReport — apps/backend/src/modules/relatorios/relatorios.controller.ts:16 |
| service | apps/backend/src/modules/relatorios/relatorios.service.ts:22 getFinanceiroReport |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | lancamentos |
| database_operations | lancamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | lancamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/relatorios/relatorios.controller.ts:16 ; apps/backend/src/modules/relatorios/relatorios.service.ts:22 |
| status | NAO_VALIDADO |

## HTTP-167 — GET /api/relatorios/atendimentos — getAtendimentosReport

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-167 |
| module | relatorios |
| functionality | GET /api/relatorios/atendimentos — getAtendimentosReport |
| entry_point | apps/frontend/src/components/pages/relatorios-page.tsx:69 { data } |
| frontend_component | apps/frontend/src/components/pages/relatorios-page.tsx |
| trigger_event | { data } |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/relatorios/atendimentos |
| controller | RelatoriosController.getAtendimentosReport — apps/backend/src/modules/relatorios/relatorios.controller.ts:26 |
| service | apps/backend/src/modules/relatorios/relatorios.service.ts:54 getAtendimentosReport |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos |
| database_operations | agendamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/relatorios/relatorios.controller.ts:26 ; apps/backend/src/modules/relatorios/relatorios.service.ts:54 |
| status | NAO_VALIDADO |

## HTTP-168 — GET /api/salas — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-168 |
| module | salas |
| functionality | GET /api/salas — findAll |
| entry_point | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:84 AgendamentoModal; apps/frontend/src/components/pages/salas-page.tsx:38 [salasRes, profsRes]; apps/frontend/src/components/pages/salas-page.tsx:131 res; apps/frontend/src/components/pages/salas-page.tsx:152 res; apps/frontend/src/components/pages/salas-page.tsx:176 res |
| frontend_component | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx; apps/frontend/src/components/pages/salas-page.tsx |
| trigger_event | AgendamentoModal; [salasRes, profsRes]; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/salas |
| controller | SalasController.findAll — apps/backend/src/modules/salas/salas.controller.ts:11 |
| service | apps/backend/src/modules/salas/salas.service.ts:10 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos, salas |
| database_operations | agendamento.findMany, sala.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos, salas; integração externa/arquivos: revisar corpo do service |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:11 ; apps/backend/src/modules/salas/salas.service.ts:10 |
| status | NAO_VALIDADO |

## HTTP-169 — GET /api/salas/:id — findOne

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-169 |
| module | salas |
| functionality | GET /api/salas/:id — findOne |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/salas/:id |
| controller | SalasController.findOne — apps/backend/src/modules/salas/salas.controller.ts:12 |
| service | apps/backend/src/modules/salas/salas.service.ts:73 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Sala não encontrada'); |
| database_tables | salas |
| database_operations | sala.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:12 ; apps/backend/src/modules/salas/salas.service.ts:73 |
| status | NAO_VALIDADO |

## HTTP-170 — POST /api/salas — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-170 |
| module | salas |
| functionality | POST /api/salas — create |
| entry_point | apps/frontend/src/components/pages/salas-page.tsx:60 handleCreateSala |
| frontend_component | apps/frontend/src/components/pages/salas-page.tsx |
| trigger_event | handleCreateSala |
| validation | Body: any |
| api_endpoint | POST /api/salas |
| controller | SalasController.create — apps/backend/src/modules/salas/salas.controller.ts:13 |
| service | apps/backend/src/modules/salas/salas.service.ts:88 create |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | salas |
| database_operations | sala.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:13 ; apps/backend/src/modules/salas/salas.service.ts:88 |
| status | NAO_VALIDADO |

## HTTP-171 — PUT /api/salas/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-171 |
| module | salas |
| functionality | PUT /api/salas/:id — update |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | PUT /api/salas/:id |
| controller | SalasController.update — apps/backend/src/modules/salas/salas.controller.ts:14 |
| service | apps/backend/src/modules/salas/salas.service.ts:73 findOne; apps/backend/src/modules/salas/salas.service.ts:93 update |
| business_rules | Regras e exceções no controller/service citados; 'Sala não encontrada'); |
| database_tables | salas |
| database_operations | sala.findUnique, sala.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:14 ; apps/backend/src/modules/salas/salas.service.ts:93 ; apps/backend/src/modules/salas/salas.service.ts:73 |
| status | NAO_VALIDADO |

## HTTP-172 — DELETE /api/salas/:id — remove

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-172 |
| module | salas |
| functionality | DELETE /api/salas/:id — remove |
| entry_point | apps/frontend/src/components/pages/salas-page.tsx:83 handleDeleteSala |
| frontend_component | apps/frontend/src/components/pages/salas-page.tsx |
| trigger_event | handleDeleteSala |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/salas/:id |
| controller | SalasController.remove — apps/backend/src/modules/salas/salas.controller.ts:15 |
| service | apps/backend/src/modules/salas/salas.service.ts:107 deleteSala; apps/backend/src/modules/salas/salas.service.ts:73 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Sala não encontrada'); |
| database_tables | salas |
| database_operations | sala.findUnique, sala.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:15 ; apps/backend/src/modules/salas/salas.service.ts:107 ; apps/backend/src/modules/salas/salas.service.ts:73 |
| status | NAO_VALIDADO |

## HTTP-173 — PATCH /api/salas/:id/status — updateStatus

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-173 |
| module | salas |
| functionality | PATCH /api/salas/:id/status — updateStatus |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Body: any |
| api_endpoint | PATCH /api/salas/:id/status |
| controller | SalasController.updateStatus — apps/backend/src/modules/salas/salas.controller.ts:16 |
| service | apps/backend/src/modules/salas/salas.service.ts:101 updateStatus |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | salas |
| database_operations | sala.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | salas; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:16 ; apps/backend/src/modules/salas/salas.service.ts:101 |
| status | NAO_VALIDADO |

## HTTP-174 — GET /api/salas/:id/ocupacao-hoje — getOcupacao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-174 |
| module | salas |
| functionality | GET /api/salas/:id/ocupacao-hoje — getOcupacao |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/salas/:id/ocupacao-hoje |
| controller | SalasController.getOcupacao — apps/backend/src/modules/salas/salas.controller.ts:17 |
| service | apps/backend/src/modules/salas/salas.service.ts:150 getOcupacaoHoje |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | agendamentos |
| database_operations | agendamento.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | agendamentos; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:17 ; apps/backend/src/modules/salas/salas.service.ts:150 |
| status | NAO_VALIDADO |

## HTTP-175 — POST /api/salas/:id/alocacoes — addAlocacao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-175 |
| module | salas |
| functionality | POST /api/salas/:id/alocacoes — addAlocacao |
| entry_point | apps/frontend/src/components/pages/salas-page.tsx:118 handleSaveAssignment |
| frontend_component | apps/frontend/src/components/pages/salas-page.tsx |
| trigger_event | handleSaveAssignment |
| validation | Body: any |
| api_endpoint | POST /api/salas/:id/alocacoes |
| controller | SalasController.addAlocacao — apps/backend/src/modules/salas/salas.controller.ts:20 |
| service | apps/backend/src/modules/salas/salas.service.ts:113 addAlocacao; apps/backend/src/modules/salas/salas.service.ts:73 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Sala não encontrada'); |
| database_tables | salas, salas_alocacoes |
| database_operations | sala.findUnique, salaAlocacao.create |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | salas, salas_alocacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:20 ; apps/backend/src/modules/salas/salas.service.ts:113 ; apps/backend/src/modules/salas/salas.service.ts:73 |
| status | NAO_VALIDADO |

## HTTP-176 — PUT /api/salas/:id/alocacoes/:alocId — updateAlocacao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-176 |
| module | salas |
| functionality | PUT /api/salas/:id/alocacoes/:alocId — updateAlocacao |
| entry_point | apps/frontend/src/components/pages/salas-page.tsx:109 handleSaveAssignment; apps/frontend/src/components/pages/salas-page.tsx:169 handleReplaceDoctor |
| frontend_component | apps/frontend/src/components/pages/salas-page.tsx |
| trigger_event | handleReplaceDoctor; handleSaveAssignment |
| validation | Body: any |
| api_endpoint | PUT /api/salas/:id/alocacoes/:alocId |
| controller | SalasController.updateAlocacao — apps/backend/src/modules/salas/salas.controller.ts:25 |
| service | apps/backend/src/modules/salas/salas.service.ts:128 updateAlocacao |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | salas_alocacoes |
| database_operations | salaAlocacao.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | salas_alocacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:25 ; apps/backend/src/modules/salas/salas.service.ts:128 |
| status | NAO_VALIDADO |

## HTTP-177 — DELETE /api/salas/:id/alocacoes/:alocId — deleteAlocacao

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-177 |
| module | salas |
| functionality | DELETE /api/salas/:id/alocacoes/:alocId — deleteAlocacao |
| entry_point | apps/frontend/src/components/pages/salas-page.tsx:148 handleDeleteAssignment |
| frontend_component | apps/frontend/src/components/pages/salas-page.tsx |
| trigger_event | handleDeleteAssignment |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/salas/:id/alocacoes/:alocId |
| controller | SalasController.deleteAlocacao — apps/backend/src/modules/salas/salas.controller.ts:34 |
| service | apps/backend/src/modules/salas/salas.service.ts:143 deleteAlocacao |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | salas_alocacoes |
| database_operations | salaAlocacao.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | salas_alocacoes; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/salas/salas.controller.ts:34 ; apps/backend/src/modules/salas/salas.service.ts:143 |
| status | NAO_VALIDADO |

## HTTP-178 — GET /api/usuarios — findAll

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-178 |
| module | usuarios |
| functionality | GET /api/usuarios — findAll |
| entry_point | apps/frontend/src/components/legacy-payroll-links.tsx:8 LegacyPayrollLinks; apps/frontend/src/components/pages/colaboradores-page.tsx:68 res; apps/frontend/src/components/pages/financeiro-page.tsx:153 [resUsers, resProfs]; apps/frontend/src/components/pages/ponto-page.tsx:149 [resRequests, resHolidays, resUsers] |
| frontend_component | apps/frontend/src/components/legacy-payroll-links.tsx; apps/frontend/src/components/pages/colaboradores-page.tsx; apps/frontend/src/components/pages/financeiro-page.tsx; apps/frontend/src/components/pages/ponto-page.tsx |
| trigger_event | LegacyPayrollLinks; [resRequests, resHolidays, resUsers]; [resUsers, resProfs]; res |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/usuarios |
| controller | UsuariosController.findAll — apps/backend/src/modules/usuarios/usuarios.controller.ts:12 |
| service | apps/backend/src/modules/usuarios/usuarios.service.ts:10 findAll |
| business_rules | Regras e exceções no controller/service citados; sem exceção de domínio explícita no trecho rastreado |
| database_tables | usuarios |
| database_operations | usuario.findMany |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/usuarios/usuarios.controller.ts:12 ; apps/backend/src/modules/usuarios/usuarios.service.ts:10 |
| status | NAO_VALIDADO |

## HTTP-179 — GET /api/usuarios/:id — findOne

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-179 |
| module | usuarios |
| functionality | GET /api/usuarios/:id — findOne |
| entry_point | API direta; consumidor na UI não identificado de forma inequívoca |
| frontend_component | NÃO IDENTIFICADO |
| trigger_event | Requisição HTTP externa |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | GET /api/usuarios/:id |
| controller | UsuariosController.findOne — apps/backend/src/modules/usuarios/usuarios.controller.ts:16 |
| service | apps/backend/src/modules/usuarios/usuarios.service.ts:24 findOne |
| business_rules | Regras e exceções no controller/service citados; 'Usuário não encontrado'); |
| database_tables | usuarios |
| database_operations | usuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Sem consumidor comprovado |
| expected_final_state | Leitura não modifica dados; resposta respeita escopo e contrato |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/usuarios/usuarios.controller.ts:16 ; apps/backend/src/modules/usuarios/usuarios.service.ts:24 |
| status | NAO_VALIDADO |

## HTTP-180 — POST /api/usuarios — create

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-180 |
| module | usuarios |
| functionality | POST /api/usuarios — create |
| entry_point | apps/frontend/src/components/pages/colaboradores-page.tsx:108 handleCreate |
| frontend_component | apps/frontend/src/components/pages/colaboradores-page.tsx |
| trigger_event | handleCreate |
| validation | Body: any |
| api_endpoint | POST /api/usuarios |
| controller | UsuariosController.create — apps/backend/src/modules/usuarios/usuarios.controller.ts:20 |
| service | apps/backend/src/modules/usuarios/usuarios.service.ts:34 create |
| business_rules | Regras e exceções no controller/service citados; 'E-mail já cadastrado'); |
| database_tables | usuarios |
| database_operations | usuario.create, usuario.findUnique |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/usuarios/usuarios.controller.ts:20 ; apps/backend/src/modules/usuarios/usuarios.service.ts:34 |
| status | NAO_VALIDADO |

## HTTP-181 — PUT /api/usuarios/:id — update

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-181 |
| module | usuarios |
| functionality | PUT /api/usuarios/:id — update |
| entry_point | apps/frontend/src/components/pages/colaboradores-page.tsx:152 handleEdit; apps/frontend/src/components/pages/colaboradores-page.tsx:176 toggleStatus; apps/frontend/src/components/pages/perfil-page.tsx:80 handleUpdateProfile |
| frontend_component | apps/frontend/src/components/pages/colaboradores-page.tsx; apps/frontend/src/components/pages/perfil-page.tsx |
| trigger_event | handleEdit; handleUpdateProfile; toggleStatus |
| validation | Body: any |
| api_endpoint | PUT /api/usuarios/:id |
| controller | UsuariosController.update — apps/backend/src/modules/usuarios/usuarios.controller.ts:24 |
| service | apps/backend/src/modules/usuarios/usuarios.service.ts:24 findOne; apps/backend/src/modules/usuarios/usuarios.service.ts:50 update |
| business_rules | Regras e exceções no controller/service citados; 'Usuário não encontrado'); |
| database_tables | usuarios |
| database_operations | usuario.findUnique, usuario.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/usuarios/usuarios.controller.ts:24 ; apps/backend/src/modules/usuarios/usuarios.service.ts:50 ; apps/backend/src/modules/usuarios/usuarios.service.ts:24 |
| status | NAO_VALIDADO |

## HTTP-182 — PUT /api/usuarios/:id/senha — changePassword

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-182 |
| module | usuarios |
| functionality | PUT /api/usuarios/:id/senha — changePassword |
| entry_point | apps/frontend/src/components/pages/colaboradores-page.tsx:156 handleEdit; apps/frontend/src/components/pages/perfil-page.tsx:120 handleChangePassword |
| frontend_component | apps/frontend/src/components/pages/colaboradores-page.tsx; apps/frontend/src/components/pages/perfil-page.tsx |
| trigger_event | handleChangePassword; handleEdit |
| validation | Body: { novaSenha: string; senhaAtual?: string } |
| api_endpoint | PUT /api/usuarios/:id/senha |
| controller | UsuariosController.changePassword — apps/backend/src/modules/usuarios/usuarios.controller.ts:28 |
| service | apps/backend/src/modules/usuarios/usuarios.service.ts:59 changePassword |
| business_rules | Regras e exceções no controller/service citados; 'A senha precisa ter entre 6 e 72 caracteres.'); ; 'Senha atual incorreta.'); |
| database_tables | usuarios |
| database_operations | usuario.findUnique, usuario.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/usuarios/usuarios.controller.ts:28 ; apps/backend/src/modules/usuarios/usuarios.service.ts:59 |
| status | NAO_VALIDADO |

## HTTP-183 — DELETE /api/usuarios/:id — remove

| Campo | Rastreabilidade / resultado |
|---|---|
| flow_id | HTTP-183 |
| module | usuarios |
| functionality | DELETE /api/usuarios/:id — remove |
| entry_point | apps/frontend/src/components/pages/colaboradores-page.tsx:173 toggleStatus |
| frontend_component | apps/frontend/src/components/pages/colaboradores-page.tsx |
| trigger_event | toggleStatus |
| validation | Sem body; examinar Query/Param. JWT global salvo @Public; teste funcional pendente. |
| api_endpoint | DELETE /api/usuarios/:id |
| controller | UsuariosController.remove — apps/backend/src/modules/usuarios/usuarios.controller.ts:34 |
| service | apps/backend/src/modules/usuarios/usuarios.service.ts:24 findOne; apps/backend/src/modules/usuarios/usuarios.service.ts:70 remove |
| business_rules | Regras e exceções no controller/service citados; 'Usuário não encontrado'); |
| database_tables | usuarios |
| database_operations | usuario.findUnique, usuario.update |
| response | Retorno declarado do handler: JSON/PDF/204 conforme método; contrato real NÃO VALIDADO |
| frontend_result | Consumidores candidatos precisam de E2E; estados/sucesso/erro catalogados no anexo de eventos |
| expected_final_state | Mutação atômica, autorização, retorno e atualização da UI; comprovar em ambiente isolado |
| dependencies | usuarios; JWT, Prisma, PostgreSQL |
| failure_points | Autorização por perfil, DTO, FK, exceções Prisma, concorrência e indisponibilidade; achados específicos no relatório 09 |
| evidence | apps/backend/src/modules/usuarios/usuarios.controller.ts:34 ; apps/backend/src/modules/usuarios/usuarios.service.ts:70 ; apps/backend/src/modules/usuarios/usuarios.service.ts:24 |
| status | NAO_VALIDADO |

## Eventos WebSocket

| Arquivo:linha | Evento | Método |
|---|---|---|
| apps/backend/src/modules/chat/chat.gateway.ts:74 | chat:join | handleJoinChat — NAO_VALIDADO em runtime |
| apps/backend/src/modules/chat/chat.gateway.ts:88 | chat:send | handleSendMessage — NAO_VALIDADO em runtime |
| apps/backend/src/modules/chat/chat.gateway.ts:121 | chat:typing | handleTyping — NAO_VALIDADO em runtime |
| apps/backend/src/modules/chat/chat.gateway.ts:137 | chat:marcar_lida | handleMarkRead — NAO_VALIDADO em runtime |
| apps/backend/src/modules/websocket/agenda.gateway.ts:35 | join:profissional | handleJoinProfissional — NAO_VALIDADO em runtime |

## Fluxos sem endpoint próprio

| ID | Entrada → processamento → destino | Estado |
|---|---|---|
| LOCAL-01 | portal-app Home/Agenda → useState/navigate → telas com dados fixos; confirmação sem persistência | PARCIAL |
| LOCAL-02 | portal-app Conteúdos/Financeiro → botões sem API → download/pagamento não comprovado | PARCIAL |
| LOCAL-03 | Login → token em memória + cookie HttpOnly → interceptor refresh → APIs protegidas | NAO_VALIDADO E2E |
| LOCAL-04 | Evolução offline → localStorage → listener online → POST prontuários → remoção local | PARCIAL: usuário/idempotência/concorrência |
| LOCAL-05 | Relatórios → GET agregados → Blob CSV → arquivo local | PARCIAL: XLSX/PDF ausentes |
| LOCAL-06 | Modelos contrato → interpolação HTML → document.write → impressão | CRITICO: conteúdo não escapado |
| LOCAL-07 | Humor no portal → localStorage por dia → cartão local | PARCIAL: sem persistência clínica |
| LOCAL-08 | Recursos mídia/quiz → formulário → POST exercício descarta campos compartilhado/perguntas | PARCIAL |
| LOCAL-09 | Menu/sidebar → localStorage perfil → links; autorização real depende do backend | PARCIAL |

Todos os 783 atributos de eventos, inclusive campos e navegação, estão em [eventos UI](evidencias/02-eventos-ui.md). Não são contados como 783 funcionalidades de negócio.

## Registros completos dos fluxos adicionais

As tabelas resumidas anteriores são índice. Abaixo estão os 20 campos obrigatórios de cada fluxo Socket/local/requisito ausente.

### SOCKET-01 — chat:join

| Campo | Rastreabilidade |
|---|---|
| flow_id | SOCKET-01 |
| module | chat/agenda |
| functionality | chat:join |
| entry_point | apps/backend/src/modules/chat/chat.gateway.ts:74 |
| frontend_component | chat-floating-dock / agenda-page (consumidor a confirmar) |
| trigger_event | Evento Socket.IO chat:join |
| validation | Middleware JWT do ChatGateway; conta/perfil/sala precisam revisão |
| api_endpoint | Socket.IO namespace / — chat:join |
| controller | apps/backend/src/modules/chat/chat.gateway.ts handleJoinChat |
| service | ChatService quando aplicável; operações constam no AST |
| business_rules | Somente identidade autenticada, destinatário/room autorizados |
| database_tables | mensagens_chat_interno para send/read; outros eventos sem persistência |
| database_operations | create/updateMany em send/read; join/to/emit nos demais |
| response | ACK/evento de resposta; runtime NAO_VALIDADO |
| frontend_result | Contatos, presença, mensagens e atualizações precisam teste de reconexão |
| expected_final_state | Entrega restrita a destinatários e persistência coerente |
| dependencies | JWT, Socket.IO, Prisma, navegador |
| failure_points | Conta inativa, broadcast excessivo, duplicação, desconexão |
| evidence | apps/backend/src/modules/chat/chat.gateway.ts:74 |
| status | NAO_VALIDADO |

### SOCKET-02 — chat:send

| Campo | Rastreabilidade |
|---|---|
| flow_id | SOCKET-02 |
| module | chat/agenda |
| functionality | chat:send |
| entry_point | apps/backend/src/modules/chat/chat.gateway.ts:88 |
| frontend_component | chat-floating-dock / agenda-page (consumidor a confirmar) |
| trigger_event | Evento Socket.IO chat:send |
| validation | Middleware JWT do ChatGateway; conta/perfil/sala precisam revisão |
| api_endpoint | Socket.IO namespace / — chat:send |
| controller | apps/backend/src/modules/chat/chat.gateway.ts handleSendMessage |
| service | ChatService quando aplicável; operações constam no AST |
| business_rules | Somente identidade autenticada, destinatário/room autorizados |
| database_tables | mensagens_chat_interno para send/read; outros eventos sem persistência |
| database_operations | create/updateMany em send/read; join/to/emit nos demais |
| response | ACK/evento de resposta; runtime NAO_VALIDADO |
| frontend_result | Contatos, presença, mensagens e atualizações precisam teste de reconexão |
| expected_final_state | Entrega restrita a destinatários e persistência coerente |
| dependencies | JWT, Socket.IO, Prisma, navegador |
| failure_points | Conta inativa, broadcast excessivo, duplicação, desconexão |
| evidence | apps/backend/src/modules/chat/chat.gateway.ts:88 |
| status | NAO_VALIDADO |

### SOCKET-03 — chat:typing

| Campo | Rastreabilidade |
|---|---|
| flow_id | SOCKET-03 |
| module | chat/agenda |
| functionality | chat:typing |
| entry_point | apps/backend/src/modules/chat/chat.gateway.ts:121 |
| frontend_component | chat-floating-dock / agenda-page (consumidor a confirmar) |
| trigger_event | Evento Socket.IO chat:typing |
| validation | Middleware JWT do ChatGateway; conta/perfil/sala precisam revisão |
| api_endpoint | Socket.IO namespace / — chat:typing |
| controller | apps/backend/src/modules/chat/chat.gateway.ts handleTyping |
| service | ChatService quando aplicável; operações constam no AST |
| business_rules | Somente identidade autenticada, destinatário/room autorizados |
| database_tables | mensagens_chat_interno para send/read; outros eventos sem persistência |
| database_operations | create/updateMany em send/read; join/to/emit nos demais |
| response | ACK/evento de resposta; runtime NAO_VALIDADO |
| frontend_result | Contatos, presença, mensagens e atualizações precisam teste de reconexão |
| expected_final_state | Entrega restrita a destinatários e persistência coerente |
| dependencies | JWT, Socket.IO, Prisma, navegador |
| failure_points | Conta inativa, broadcast excessivo, duplicação, desconexão |
| evidence | apps/backend/src/modules/chat/chat.gateway.ts:121 |
| status | NAO_VALIDADO |

### SOCKET-04 — chat:marcar_lida

| Campo | Rastreabilidade |
|---|---|
| flow_id | SOCKET-04 |
| module | chat/agenda |
| functionality | chat:marcar_lida |
| entry_point | apps/backend/src/modules/chat/chat.gateway.ts:137 |
| frontend_component | chat-floating-dock / agenda-page (consumidor a confirmar) |
| trigger_event | Evento Socket.IO chat:marcar_lida |
| validation | Middleware JWT do ChatGateway; conta/perfil/sala precisam revisão |
| api_endpoint | Socket.IO namespace / — chat:marcar_lida |
| controller | apps/backend/src/modules/chat/chat.gateway.ts handleMarkRead |
| service | ChatService quando aplicável; operações constam no AST |
| business_rules | Somente identidade autenticada, destinatário/room autorizados |
| database_tables | mensagens_chat_interno para send/read; outros eventos sem persistência |
| database_operations | create/updateMany em send/read; join/to/emit nos demais |
| response | ACK/evento de resposta; runtime NAO_VALIDADO |
| frontend_result | Contatos, presença, mensagens e atualizações precisam teste de reconexão |
| expected_final_state | Entrega restrita a destinatários e persistência coerente |
| dependencies | JWT, Socket.IO, Prisma, navegador |
| failure_points | Conta inativa, broadcast excessivo, duplicação, desconexão |
| evidence | apps/backend/src/modules/chat/chat.gateway.ts:137 |
| status | NAO_VALIDADO |

### SOCKET-05 — join:profissional

| Campo | Rastreabilidade |
|---|---|
| flow_id | SOCKET-05 |
| module | chat/agenda |
| functionality | join:profissional |
| entry_point | apps/backend/src/modules/websocket/agenda.gateway.ts:35 |
| frontend_component | chat-floating-dock / agenda-page (consumidor a confirmar) |
| trigger_event | Evento Socket.IO join:profissional |
| validation | Middleware JWT do ChatGateway; conta/perfil/sala precisam revisão |
| api_endpoint | Socket.IO namespace / — join:profissional |
| controller | apps/backend/src/modules/websocket/agenda.gateway.ts handleJoinProfissional |
| service | ChatService quando aplicável; operações constam no AST |
| business_rules | Somente identidade autenticada, destinatário/room autorizados |
| database_tables | mensagens_chat_interno para send/read; outros eventos sem persistência |
| database_operations | create/updateMany em send/read; join/to/emit nos demais |
| response | ACK/evento de resposta; runtime NAO_VALIDADO |
| frontend_result | Contatos, presença, mensagens e atualizações precisam teste de reconexão |
| expected_final_state | Entrega restrita a destinatários e persistência coerente |
| dependencies | JWT, Socket.IO, Prisma, navegador |
| failure_points | Conta inativa, broadcast excessivo, duplicação, desconexão |
| evidence | apps/backend/src/modules/websocket/agenda.gateway.ts:35 |
| status | NAO_VALIDADO |

### LOCAL-01 — Portal app navegação

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-01 |
| module | frontend |
| functionality | Portal app navegação |
| entry_point | apps/portal-app/src/App.tsx |
| frontend_component | apps/portal-app/src/App.tsx |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | Estado local com dados fixos, sem API |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | Estado local com dados fixos, sem API |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/portal-app/src/App.tsx |
| status | PARCIAL |

### LOCAL-02 — Portal app documentos/pagamento

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-02 |
| module | frontend |
| functionality | Portal app documentos/pagamento |
| entry_point | apps/portal-app/src/App.tsx |
| frontend_component | apps/portal-app/src/App.tsx |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | Botões locais sem backend |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | Botões locais sem backend |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/portal-app/src/App.tsx |
| status | PARCIAL |

### LOCAL-03 — Login e restauração da sessão

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-03 |
| module | frontend |
| functionality | Login e restauração da sessão |
| entry_point | apps/frontend/src/lib/api.ts |
| frontend_component | apps/frontend/src/lib/api.ts |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | Token em memória → refresh por cookie → retry |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | Token em memória → refresh por cookie → retry |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/frontend/src/lib/api.ts |
| status | NAO_VALIDADO |

### LOCAL-04 — Prontuário offline

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-04 |
| module | frontend |
| functionality | Prontuário offline |
| entry_point | apps/frontend/src/lib/offline-sync.ts |
| frontend_component | apps/frontend/src/lib/offline-sync.ts |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | localStorage → POST /prontuarios → limpeza; falhas AU-08/A15 |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | localStorage → POST /prontuarios → limpeza; falhas AU-08/A15 |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/frontend/src/lib/offline-sync.ts |
| status | PARCIAL |

### LOCAL-05 — Exportação CSV

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-05 |
| module | frontend |
| functionality | Exportação CSV |
| entry_point | apps/frontend/src/components/pages/relatorios-page.tsx |
| frontend_component | apps/frontend/src/components/pages/relatorios-page.tsx |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | GET relatório → Blob → arquivo local; XLSX/PDF ausentes |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | GET relatório → Blob → arquivo local; XLSX/PDF ausentes |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/frontend/src/components/pages/relatorios-page.tsx |
| status | PARCIAL |

### LOCAL-06 — Impressão de modelo

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-06 |
| module | frontend |
| functionality | Impressão de modelo |
| entry_point | apps/frontend/src/components/pages/contratos-page.tsx |
| frontend_component | apps/frontend/src/components/pages/contratos-page.tsx |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | Template persistido → document.write sem escape → impressão |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | Template persistido → document.write sem escape → impressão |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/frontend/src/components/pages/contratos-page.tsx |
| status | CRITICO |

### LOCAL-07 — Humor do dia

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-07 |
| module | frontend |
| functionality | Humor do dia |
| entry_point | apps/frontend/src/components/portal/portal-mood-checkin.tsx |
| frontend_component | apps/frontend/src/components/portal/portal-mood-checkin.tsx |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | Escolha → localStorage por dia → cartão; sem banco |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | Escolha → localStorage por dia → cartão; sem banco |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/frontend/src/components/portal/portal-mood-checkin.tsx |
| status | PARCIAL |

### LOCAL-08 — Mídia/quiz e compartilhamento

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-08 |
| module | frontend |
| functionality | Mídia/quiz e compartilhamento |
| entry_point | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx |
| frontend_component | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | Upload/exercício real, porém controles extras descartados |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | Upload/exercício real, porém controles extras descartados |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx |
| status | PARCIAL |

### LOCAL-09 — Navegação/perfis

| Campo | Rastreabilidade |
|---|---|
| flow_id | LOCAL-09 |
| module | frontend |
| functionality | Navegação/perfis |
| entry_point | apps/frontend/src/components/layout/app-sidebar.tsx |
| frontend_component | apps/frontend/src/components/layout/app-sidebar.tsx |
| trigger_event | Clique/envio/evento de conexão conforme handler |
| validation | Validação local; regras específicas e lacunas no 02/09 |
| api_endpoint | Ver fluxo HTTP associado no corpo/AST; N/A para ação puramente local |
| controller | N/A para ação local; controller correspondente para chamadas |
| service | N/A local ou service no fluxo HTTP associado |
| business_rules | Perfil localStorage → filtragem do menu → rota; não substitui guard |
| database_tables | localStorage/Blob/DOM ou tabelas do endpoint associado |
| database_operations | N/A onde não há banco; POST quando indicado |
| response | Perfil localStorage → filtragem do menu → rota; não substitui guard |
| frontend_result | Mudança visual/artefato somente após resultado real |
| expected_final_state | Estado persistente esperado deve sobreviver a recarga se anunciado |
| dependencies | Navegador, autenticação e chamadas API quando existentes |
| failure_points | A03/A15/A16/A26/A34/A37; sem teste E2E |
| evidence | apps/frontend/src/components/layout/app-sidebar.tsx |
| status | PARCIAL |

### GAP-01 — Lembretes automáticos 24h

| Campo | Rastreabilidade |
|---|---|
| flow_id | GAP-01 |
| module | comunicacao/agenda |
| functionality | Lembretes automáticos 24h |
| entry_point | Requisito ROADMAP_100.md |
| frontend_component | NÃO ENCONTRADO no fluxo requerido |
| trigger_event | Evento de negócio/botão ainda necessário |
| validation | NÃO IMPLEMENTADA no fluxo requerido |
| api_endpoint | NÃO ENCONTRADO |
| controller | Módulos adjacentes existem; handler dedicado não encontrado |
| service | NÃO ENCONTRADO para a automação completa |
| business_rules | Scheduler→fila→provedor→histórico |
| database_tables | Modelos adjacentes; crédito/reposição/documento RH podem exigir novos vínculos |
| database_operations | NÃO IMPLEMENTADAS no fluxo completo |
| response | Não disponível |
| frontend_result | Não disponível |
| expected_final_state | Resultado do requisito descrito no nome |
| dependencies | Plano de produto e módulos correlatos |
| failure_points | Ausência do caminho final; não foi inferido funcionamento por código adjacente |
| evidence | ROADMAP_100.md + inventário completo de handlers/consumidores |
| status | INEXISTENTE |

### GAP-02 — Sugestão automática da lista de espera após cancelamento

| Campo | Rastreabilidade |
|---|---|
| flow_id | GAP-02 |
| module | agenda |
| functionality | Sugestão automática da lista de espera após cancelamento |
| entry_point | Requisito ROADMAP_100.md |
| frontend_component | NÃO ENCONTRADO no fluxo requerido |
| trigger_event | Evento de negócio/botão ainda necessário |
| validation | NÃO IMPLEMENTADA no fluxo requerido |
| api_endpoint | NÃO ENCONTRADO |
| controller | Módulos adjacentes existem; handler dedicado não encontrado |
| service | NÃO ENCONTRADO para a automação completa |
| business_rules | Cancelamento→matching por vaga→sugestão à recepção |
| database_tables | Modelos adjacentes; crédito/reposição/documento RH podem exigir novos vínculos |
| database_operations | NÃO IMPLEMENTADAS no fluxo completo |
| response | Não disponível |
| frontend_result | Não disponível |
| expected_final_state | Resultado do requisito descrito no nome |
| dependencies | Plano de produto e módulos correlatos |
| failure_points | Ausência do caminho final; não foi inferido funcionamento por código adjacente |
| evidence | ROADMAP_100.md + inventário completo de handlers/consumidores |
| status | INEXISTENTE |

### GAP-03 — Crédito automático de reposição por falta justificada

| Campo | Rastreabilidade |
|---|---|
| flow_id | GAP-03 |
| module | frequencia |
| functionality | Crédito automático de reposição por falta justificada |
| entry_point | Requisito ROADMAP_100.md |
| frontend_component | NÃO ENCONTRADO no fluxo requerido |
| trigger_event | Evento de negócio/botão ainda necessário |
| validation | NÃO IMPLEMENTADA no fluxo requerido |
| api_endpoint | NÃO ENCONTRADO |
| controller | Módulos adjacentes existem; handler dedicado não encontrado |
| service | NÃO ENCONTRADO para a automação completa |
| business_rules | Falta justificada→crédito único→uso em nova sessão |
| database_tables | Modelos adjacentes; crédito/reposição/documento RH podem exigir novos vínculos |
| database_operations | NÃO IMPLEMENTADAS no fluxo completo |
| response | Não disponível |
| frontend_result | Não disponível |
| expected_final_state | Resultado do requisito descrito no nome |
| dependencies | Plano de produto e módulos correlatos |
| failure_points | Ausência do caminho final; não foi inferido funcionamento por código adjacente |
| evidence | ROADMAP_100.md + inventário completo de handlers/consumidores |
| status | INEXISTENTE |

### GAP-04 — Alerta de três faltas no mês

| Campo | Rastreabilidade |
|---|---|
| flow_id | GAP-04 |
| module | dashboard/notificacoes |
| functionality | Alerta de três faltas no mês |
| entry_point | Requisito ROADMAP_100.md |
| frontend_component | NÃO ENCONTRADO no fluxo requerido |
| trigger_event | Evento de negócio/botão ainda necessário |
| validation | NÃO IMPLEMENTADA no fluxo requerido |
| api_endpoint | NÃO ENCONTRADO |
| controller | Módulos adjacentes existem; handler dedicado não encontrado |
| service | NÃO ENCONTRADO para a automação completa |
| business_rules | Contagem mensal→evento→notificação a equipe |
| database_tables | Modelos adjacentes; crédito/reposição/documento RH podem exigir novos vínculos |
| database_operations | NÃO IMPLEMENTADAS no fluxo completo |
| response | Não disponível |
| frontend_result | Não disponível |
| expected_final_state | Resultado do requisito descrito no nome |
| dependencies | Plano de produto e módulos correlatos |
| failure_points | Ausência do caminho final; não foi inferido funcionamento por código adjacente |
| evidence | ROADMAP_100.md + inventário completo de handlers/consumidores |
| status | INEXISTENTE |

### GAP-05 — Documentos profissionais vinculados ao RH

| Campo | Rastreabilidade |
|---|---|
| flow_id | GAP-05 |
| module | usuarios |
| functionality | Documentos profissionais vinculados ao RH |
| entry_point | Requisito ROADMAP_100.md |
| frontend_component | NÃO ENCONTRADO no fluxo requerido |
| trigger_event | Evento de negócio/botão ainda necessário |
| validation | NÃO IMPLEMENTADA no fluxo requerido |
| api_endpoint | NÃO ENCONTRADO |
| controller | Módulos adjacentes existem; handler dedicado não encontrado |
| service | NÃO ENCONTRADO para a automação completa |
| business_rules | Upload→vínculo colaborador→download privado |
| database_tables | Modelos adjacentes; crédito/reposição/documento RH podem exigir novos vínculos |
| database_operations | NÃO IMPLEMENTADAS no fluxo completo |
| response | Não disponível |
| frontend_result | Não disponível |
| expected_final_state | Resultado do requisito descrito no nome |
| dependencies | Plano de produto e módulos correlatos |
| failure_points | Ausência do caminho final; não foi inferido funcionamento por código adjacente |
| evidence | ROADMAP_100.md + inventário completo de handlers/consumidores |
| status | INEXISTENTE |

### GAP-06 — Assinatura externa por token enviado em WhatsApp

| Campo | Rastreabilidade |
|---|---|
| flow_id | GAP-06 |
| module | contratos |
| functionality | Assinatura externa por token enviado em WhatsApp |
| entry_point | Requisito ROADMAP_100.md |
| frontend_component | NÃO ENCONTRADO no fluxo requerido |
| trigger_event | Evento de negócio/botão ainda necessário |
| validation | NÃO IMPLEMENTADA no fluxo requerido |
| api_endpoint | NÃO ENCONTRADO |
| controller | Módulos adjacentes existem; handler dedicado não encontrado |
| service | NÃO ENCONTRADO para a automação completa |
| business_rules | Convite→token limitado→assinatura pelo responsável |
| database_tables | Modelos adjacentes; crédito/reposição/documento RH podem exigir novos vínculos |
| database_operations | NÃO IMPLEMENTADAS no fluxo completo |
| response | Não disponível |
| frontend_result | Não disponível |
| expected_final_state | Resultado do requisito descrito no nome |
| dependencies | Plano de produto e módulos correlatos |
| failure_points | Ausência do caminho final; não foi inferido funcionamento por código adjacente |
| evidence | ROADMAP_100.md + inventário completo de handlers/consumidores |
| status | INEXISTENTE |

### GAP-07 — Dossiê histórico unificado em PDF

| Campo | Rastreabilidade |
|---|---|
| flow_id | GAP-07 |
| module | prontuarios |
| functionality | Dossiê histórico unificado em PDF |
| entry_point | Requisito ROADMAP_100.md |
| frontend_component | NÃO ENCONTRADO no fluxo requerido |
| trigger_event | Evento de negócio/botão ainda necessário |
| validation | NÃO IMPLEMENTADA no fluxo requerido |
| api_endpoint | NÃO ENCONTRADO |
| controller | Módulos adjacentes existem; handler dedicado não encontrado |
| service | NÃO ENCONTRADO para a automação completa |
| business_rules | Seleção paciente→compilação histórico→PDF privado |
| database_tables | Modelos adjacentes; crédito/reposição/documento RH podem exigir novos vínculos |
| database_operations | NÃO IMPLEMENTADAS no fluxo completo |
| response | Não disponível |
| frontend_result | Não disponível |
| expected_final_state | Resultado do requisito descrito no nome |
| dependencies | Plano de produto e módulos correlatos |
| failure_points | Ausência do caminho final; não foi inferido funcionamento por código adjacente |
| evidence | ROADMAP_100.md + inventário completo de handlers/consumidores |
| status | INEXISTENTE |

