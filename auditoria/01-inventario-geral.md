# 01 — Inventário geral

Data: 17/11/2026. Inventário estático e inspeção somente leitura da VPS.

**Denominadores:** 26 módulos NestJS em `src/modules`, 1 controller de saúde, 183 operações HTTP, 43 modelos Prisma, 168 arquivos frontend TS/TSX, 164 chamadas diretas de API e 783 atributos de eventos JSX. Não equivalem a fluxos aprovados.

Arquitetura: monorepo pnpm/Turborepo; NestJS 10, Prisma 6, PostgreSQL e Redis/Bull; dois sites Next.js 15/React 19; portal-app React/Vite/Capacitor separado; serviços Express Gemini e whatsapp-web.js/Puppeteer. Documentação que menciona Baileys diverge do código.

Base Git e hashes: [baseline](evidencias/00-baseline.md). Alterações anteriores de implantação foram preservadas.

## Módulos e persistência

| Módulo | Controllers | Services | Entidades utilizadas (união estática) |
|---|---|---|---|
| agenda | apps/backend/src/modules/agenda/agenda.controller.ts | apps/backend/src/modules/agenda/agenda.service.ts | agendamentos, bloqueios_agenda, frequencias, lancamentos, lista_espera, pacientes, salas |
| arquivos | apps/backend/src/modules/arquivos/arquivos.controller.ts, apps/backend/src/modules/arquivos/private-storage.controller.ts | apps/backend/src/modules/arquivos/arquivos.service.ts | arquivos, contratos, exercicios_casa, lancamentos, laudos, responsaveis |
| audit | apps/backend/src/modules/audit/audit.controller.ts | apps/backend/src/modules/audit/audit.service.ts | audit_logs |
| auth | apps/backend/src/modules/auth/auth.controller.ts | apps/backend/src/modules/auth/auth.service.ts | agendamentos, audit_logs, exercicios_casa, refresh_tokens, responsaveis, usuarios |
| avaliacoes | apps/backend/src/modules/avaliacoes/avaliacoes.controller.ts | apps/backend/src/modules/avaliacoes/avaliacoes.service.ts | avaliacoes, profissionais, tipos_avaliacao |
| chat | apps/backend/src/modules/chat/chat.controller.ts | apps/backend/src/modules/chat/chat.service.ts | mensagens_chat_interno, usuarios |
| comunicacao | apps/backend/src/modules/comunicacao/comunicacao.controller.ts | apps/backend/src/modules/comunicacao/comunicacao.service.ts | chatbot_passos, mensagem_fila, triagem_leads |
| contratos | apps/backend/src/modules/contratos/contratos.controller.ts | apps/backend/src/modules/contratos/contratos.service.ts | contratos, lancamentos, modelos_contrato |
| dashboard | apps/backend/src/modules/dashboard/dashboard.controller.ts | apps/backend/src/modules/dashboard/dashboard.service.ts | agendamentos, lancamentos, pacientes, profissionais |
| escolar | apps/backend/src/modules/escolar/escolar.controller.ts | apps/backend/src/modules/escolar/escolar.service.ts | contatos_escolares, relatorios_escolares, reunioes_escolares |
| exercicios | apps/backend/src/modules/exercicios/exercicios.controller.ts | apps/backend/src/modules/exercicios/exercicios.service.ts | exercicios_casa |
| financeiro | apps/backend/src/modules/financeiro/financeiro.controller.ts, apps/backend/src/modules/financeiro/payment-documents.controller.ts | apps/backend/src/modules/financeiro/financeiro.service.ts | adiantamentos, agendamentos, configuracoes, contratos, fechamentos_caixa, lancamentos, responsaveis, usuarios |
| frequencia | apps/backend/src/modules/frequencia/frequencia.controller.ts | apps/backend/src/modules/frequencia/frequencia.service.ts | frequencias |
| ia | apps/backend/src/modules/ia/ia.controller.ts | apps/backend/src/modules/ia/ia.service.ts | evolucoes, frequencias, pacientes, prontuarios |
| laudos | apps/backend/src/modules/laudos/laudos.controller.ts | apps/backend/src/modules/laudos/laudos.service.ts | laudos, modelos_laudo |
| materiais | apps/backend/src/modules/materiais/materiais.controller.ts | apps/backend/src/modules/materiais/materiais.service.ts | materiais |
| notificacoes | apps/backend/src/modules/notificacoes/notificacoes.controller.ts | apps/backend/src/modules/notificacoes/notificacoes.service.ts | notificacoes |
| pacientes | apps/backend/src/modules/pacientes/pacientes.controller.ts | apps/backend/src/modules/pacientes/pacientes.service.ts | agendamentos, arquivos, avaliacoes, evolucoes, lancamentos, laudos, pacientes, prontuarios |
| plano-terapeutico | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.controller.ts | apps/backend/src/modules/plano-terapeutico/plano-terapeutico.service.ts | historico_progresso, metas_terapeuticas, planos_terapeuticos |
| ponto | apps/backend/src/modules/ponto/ponto.controller.ts | apps/backend/src/modules/ponto/ponto.service.ts | feriados, lancamentos, registros_ponto, usuarios |
| profissionais | apps/backend/src/modules/profissionais/profissionais.controller.ts | apps/backend/src/modules/profissionais/profissionais.service.ts | agendamentos, profissionais, usuarios |
| prontuarios | apps/backend/src/modules/prontuarios/prontuarios.controller.ts | apps/backend/src/modules/prontuarios/prontuarios.service.ts | pacientes, profissionais, prontuarios |
| relatorios | apps/backend/src/modules/relatorios/relatorios.controller.ts | apps/backend/src/modules/relatorios/relatorios.service.ts | agendamentos, lancamentos, pacientes |
| salas | apps/backend/src/modules/salas/salas.controller.ts | apps/backend/src/modules/salas/salas.service.ts | agendamentos, salas, salas_alocacoes |
| usuarios | apps/backend/src/modules/usuarios/usuarios.controller.ts | apps/backend/src/modules/usuarios/usuarios.service.ts | usuarios |
| websocket |  |  |  |

## Páginas Next.js

| Rota | Arquivo |
|---|---|
| /agenda | apps/frontend/src/app/(app)/agenda/page.tsx |
| /arquivos | apps/frontend/src/app/(app)/arquivos/page.tsx |
| /avaliacoes | apps/frontend/src/app/(app)/avaliacoes/page.tsx |
| /colaboradores | apps/frontend/src/app/(app)/colaboradores/page.tsx |
| /comunicacao | apps/frontend/src/app/(app)/comunicacao/page.tsx |
| /configuracoes | apps/frontend/src/app/(app)/configuracoes/page.tsx |
| /contratos | apps/frontend/src/app/(app)/contratos/page.tsx |
| /dashboard | apps/frontend/src/app/(app)/dashboard/page.tsx |
| /escolar | apps/frontend/src/app/(app)/escolar/page.tsx |
| /financeiro | apps/frontend/src/app/(app)/financeiro/page.tsx |
| /frequencia | apps/frontend/src/app/(app)/frequencia/page.tsx |
| /ia | apps/frontend/src/app/(app)/ia/page.tsx |
| /lista-espera | apps/frontend/src/app/(app)/lista-espera/page.tsx |
| /login | apps/frontend/src/app/login/page.tsx |
| /pacientes | apps/frontend/src/app/(app)/pacientes/page.tsx |
| /perfil | apps/frontend/src/app/(app)/perfil/page.tsx |
| /plano-terapeutico | apps/frontend/src/app/(app)/plano-terapeutico/page.tsx |
| /ponto | apps/frontend/src/app/(app)/ponto/page.tsx |
| /portal | apps/frontend/src/app/portal/page.tsx |
| /portal/agenda | apps/frontend/src/app/portal/agenda/page.tsx |
| /portal/conteudos | apps/frontend/src/app/portal/conteudos/page.tsx |
| /portal/dashboard | apps/frontend/src/app/portal/dashboard/page.tsx |
| /portal/familia | apps/frontend/src/app/portal/familia/page.tsx |
| /portal/financeiro | apps/frontend/src/app/portal/financeiro/page.tsx |
| /portal/login | apps/frontend/src/app/portal/login/page.tsx |
| /portal/perfil | apps/frontend/src/app/portal/perfil/page.tsx |
| /profissionais | apps/frontend/src/app/(app)/profissionais/page.tsx |
| /prontuarios | apps/frontend/src/app/(app)/prontuarios/page.tsx |
| /relatorios | apps/frontend/src/app/(app)/relatorios/page.tsx |
| /salas | apps/frontend/src/app/(app)/salas/page.tsx |
| landing:/ | apps/landingpage/src/app/page.tsx |

O `portal-app` define 5 rotas React Router próprias no `App.tsx`; não é a implementação Next.js hospedada em `/portal`.

## Entidades e tabelas

| Modelo | Tabela | Campos de relação e índices |
|---|---|---|
| Usuario | usuarios | 3 relações; 1 índices explícitos (exclui PK/unique) |
| RefreshToken | refresh_tokens | 2 relações; 1 índices explícitos (exclui PK/unique) |
| Profissional | profissionais | 1 relações; 0 índices explícitos (exclui PK/unique) |
| ProfissionalSala | profissionais_salas | 2 relações; 0 índices explícitos (exclui PK/unique) |
| Sala | salas | 0 relações; 0 índices explícitos (exclui PK/unique) |
| SalaAlocacao | salas_alocacoes | 2 relações; 2 índices explícitos (exclui PK/unique) |
| Paciente | pacientes | 0 relações; 2 índices explícitos (exclui PK/unique) |
| Diagnostico | diagnosticos | 1 relações; 0 índices explícitos (exclui PK/unique) |
| Responsavel | responsaveis | 1 relações; 0 índices explícitos (exclui PK/unique) |
| Agendamento | agendamentos | 3 relações; 3 índices explícitos (exclui PK/unique) |
| BloqueioAgenda | bloqueios_agenda | 1 relações; 0 índices explícitos (exclui PK/unique) |
| ListaEspera | lista_espera | 0 relações; 0 índices explícitos (exclui PK/unique) |
| Prontuario | prontuarios | 3 relações; 2 índices explícitos (exclui PK/unique) |
| TipoAvaliacao | tipos_avaliacao | 0 relações; 0 índices explícitos (exclui PK/unique) |
| Avaliacao | avaliacoes | 3 relações; 0 índices explícitos (exclui PK/unique) |
| PlanoTerapeutico | planos_terapeuticos | 1 relações; 0 índices explícitos (exclui PK/unique) |
| MetaTerapeutica | metas_terapeuticas | 1 relações; 0 índices explícitos (exclui PK/unique) |
| HistoricoProgresso | historico_progresso | 1 relações; 0 índices explícitos (exclui PK/unique) |
| Evolucao | evolucoes | 1 relações; 1 índices explícitos (exclui PK/unique) |
| Frequencia | frequencias | 2 relações; 0 índices explícitos (exclui PK/unique) |
| Lancamento | lancamentos | 2 relações; 4 índices explícitos (exclui PK/unique) |
| Contrato | contratos | 1 relações; 0 índices explícitos (exclui PK/unique) |
| ModeloContrato | modelos_contrato | 0 relações; 0 índices explícitos (exclui PK/unique) |
| Arquivo | arquivos | 1 relações; 0 índices explícitos (exclui PK/unique) |
| ModeloLaudo | modelos_laudo | 0 relações; 0 índices explícitos (exclui PK/unique) |
| Laudo | laudos | 2 relações; 0 índices explícitos (exclui PK/unique) |
| ExercicioCasa | exercicios_casa | 1 relações; 0 índices explícitos (exclui PK/unique) |
| ContatoEscolar | contatos_escolares | 1 relações; 0 índices explícitos (exclui PK/unique) |
| ReuniaoEscolar | reunioes_escolares | 1 relações; 0 índices explícitos (exclui PK/unique) |
| RelatorioEscolar | relatorios_escolares | 1 relações; 0 índices explícitos (exclui PK/unique) |
| Notificacao | notificacoes | 1 relações; 1 índices explícitos (exclui PK/unique) |
| AuditLog | audit_logs | 1 relações; 3 índices explícitos (exclui PK/unique) |
| ConsentimentoLGPD | consentimentos_lgpd | 0 relações; 1 índices explícitos (exclui PK/unique) |
| Material | materiais | 0 relações; 0 índices explícitos (exclui PK/unique) |
| Configuracao | configuracoes | 0 relações; 0 índices explícitos (exclui PK/unique) |
| RegistroPonto | registros_ponto | 1 relações; 2 índices explícitos (exclui PK/unique) |
| Feriado | feriados | 0 relações; 0 índices explícitos (exclui PK/unique) |
| FechamentoCaixa | fechamentos_caixa | 1 relações; 0 índices explícitos (exclui PK/unique) |
| Adiantamento | adiantamentos | 1 relações; 0 índices explícitos (exclui PK/unique) |
| MensagemFila | mensagem_fila | 0 relações; 0 índices explícitos (exclui PK/unique) |
| ChatbotPasso | chatbot_passos | 0 relações; 0 índices explícitos (exclui PK/unique) |
| TriagemLead | triagem_leads | 0 relações; 0 índices explícitos (exclui PK/unique) |
| MensagemChatInterno | mensagens_chat_interno | 2 relações; 2 índices explícitos (exclui PK/unique) |

## Fontes, componentes e integrações

| Arquivo | Linhas | Chamadas API | Eventos |
|---|---:|---:|---:|
| apps/frontend/src/app/(app)/agenda/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/arquivos/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/avaliacoes/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/colaboradores/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/comunicacao/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/configuracoes/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/contratos/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/dashboard/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/escolar/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/financeiro/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/frequencia/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/ia/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/layout.tsx | 31 | 0 | 0 |
| apps/frontend/src/app/(app)/lista-espera/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/pacientes/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/perfil/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/plano-terapeutico/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/ponto/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/profissionais/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/prontuarios/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/relatorios/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/(app)/salas/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/layout.tsx | 67 | 0 | 0 |
| apps/frontend/src/app/login/page.tsx | 12 | 0 | 0 |
| apps/frontend/src/app/portal/agenda/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/portal/conteudos/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/portal/dashboard/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/portal/familia/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/portal/financeiro/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/portal/layout.tsx | 36 | 0 | 0 |
| apps/frontend/src/app/portal/login/page.tsx | 12 | 0 | 0 |
| apps/frontend/src/app/portal/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/app/portal/perfil/page.tsx | 11 | 0 | 0 |
| apps/frontend/src/components/chat/chat-floating-dock.tsx | 791 | 4 | 13 |
| apps/frontend/src/components/layout/app-header.tsx | 473 | 2 | 14 |
| apps/frontend/src/components/layout/app-sidebar.tsx | 457 | 0 | 2 |
| apps/frontend/src/components/legacy-payroll-links.tsx | 12 | 3 | 3 |
| apps/frontend/src/components/pages/agenda/agenda-grid.tsx | 392 | 0 | 19 |
| apps/frontend/src/components/pages/agenda/agendamento-modal.tsx | 326 | 2 | 12 |
| apps/frontend/src/components/pages/agenda/profissionais-filter.tsx | 81 | 0 | 3 |
| apps/frontend/src/components/pages/agenda/slot-details-modal.tsx | 81 | 0 | 6 |
| apps/frontend/src/components/pages/agenda/wait-list.tsx | 54 | 0 | 2 |
| apps/frontend/src/components/pages/agenda-page.tsx | 496 | 8 | 17 |
| apps/frontend/src/components/pages/arquivos-page.tsx | 465 | 4 | 14 |
| apps/frontend/src/components/pages/avaliacoes-page.tsx | 8 | 0 | 0 |
| apps/frontend/src/components/pages/colaboradores-page.tsx | 812 | 6 | 34 |
| apps/frontend/src/components/pages/comunicacao-page.tsx | 836 | 10 | 26 |
| apps/frontend/src/components/pages/configuracoes-page.tsx | 13 | 0 | 0 |
| apps/frontend/src/components/pages/contratos-page.tsx | 627 | 7 | 24 |
| apps/frontend/src/components/pages/dashboard/alertas-list.tsx | 66 | 0 | 0 |
| apps/frontend/src/components/pages/dashboard/aniversariantes-list.tsx | 67 | 0 | 0 |
| apps/frontend/src/components/pages/dashboard/charts.tsx | 196 | 0 | 0 |
| apps/frontend/src/components/pages/dashboard/consultas-list.tsx | 102 | 0 | 0 |
| apps/frontend/src/components/pages/dashboard/stat-card.tsx | 210 | 0 | 0 |
| apps/frontend/src/components/pages/dashboard-page.tsx | 408 | 4 | 1 |
| apps/frontend/src/components/pages/escolar-page.tsx | 634 | 6 | 26 |
| apps/frontend/src/components/pages/financeiro-page.tsx | 1984 | 19 | 50 |
| apps/frontend/src/components/pages/frequencia-page.tsx | 8 | 0 | 0 |
| apps/frontend/src/components/pages/ia-page.tsx | 260 | 4 | 5 |
| apps/frontend/src/components/pages/lista-espera-page.tsx | 261 | 3 | 12 |
| apps/frontend/src/components/pages/login-page.tsx | 343 | 1 | 4 |
| apps/frontend/src/components/pages/pacientes/paciente-card.tsx | 121 | 0 | 1 |
| apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx | 796 | 1 | 39 |
| apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx | 791 | 5 | 20 |
| apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx | 131 | 0 | 11 |
| apps/frontend/src/components/pages/pacientes-page.tsx | 214 | 2 | 7 |
| apps/frontend/src/components/pages/perfil-page.tsx | 441 | 4 | 12 |
| apps/frontend/src/components/pages/plano-terapeutico/plano-card.tsx | 75 | 0 | 2 |
| apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx | 218 | 0 | 13 |
| apps/frontend/src/components/pages/plano-terapeutico-page.tsx | 8 | 0 | 0 |
| apps/frontend/src/components/pages/ponto-page.tsx | 1448 | 12 | 45 |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx | 421 | 11 | 30 |
| apps/frontend/src/components/pages/portal-login-page.tsx | 161 | 1 | 3 |
| apps/frontend/src/components/pages/profissionais/profissional-card.tsx | 134 | 0 | 1 |
| apps/frontend/src/components/pages/profissionais/profissional-modal.tsx | 653 | 1 | 34 |
| apps/frontend/src/components/pages/profissionais-page.tsx | 449 | 2 | 8 |
| apps/frontend/src/components/pages/prontuarios/paciente-profile-banner.tsx | 146 | 0 | 0 |
| apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx | 646 | 3 | 20 |
| apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx | 238 | 1 | 9 |
| apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx | 612 | 2 | 16 |
| apps/frontend/src/components/pages/prontuarios/tab-ficha-paciente.tsx | 195 | 0 | 0 |
| apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx | 171 | 1 | 7 |
| apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx | 356 | 0 | 15 |
| apps/frontend/src/components/pages/prontuarios-page.tsx | 453 | 10 | 14 |
| apps/frontend/src/components/pages/relatorios-page.tsx | 187 | 1 | 3 |
| apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx | 209 | 0 | 8 |
| apps/frontend/src/components/pages/salas/sala-card.tsx | 128 | 0 | 2 |
| apps/frontend/src/components/pages/salas/sala-details-modal.tsx | 227 | 0 | 7 |
| apps/frontend/src/components/pages/salas/sala-replace-doctor-modal.tsx | 117 | 0 | 5 |
| apps/frontend/src/components/pages/salas-page.tsx | 402 | 11 | 21 |
| apps/frontend/src/components/payment-code.tsx | 12 | 1 | 1 |
| apps/frontend/src/components/payment-settings.tsx | 15 | 6 | 4 |
| apps/frontend/src/components/portal/index.ts | 18 | 0 | 0 |
| apps/frontend/src/components/portal/portal-bottom-nav.tsx | 103 | 0 | 1 |
| apps/frontend/src/components/portal/portal-confetti.tsx | 64 | 0 | 1 |
| apps/frontend/src/components/portal/portal-family-card.tsx | 71 | 0 | 1 |
| apps/frontend/src/components/portal/portal-header.tsx | 130 | 0 | 3 |
| apps/frontend/src/components/portal/portal-mascot-companion.tsx | 164 | 0 | 1 |
| apps/frontend/src/components/portal/portal-modals.tsx | 486 | 0 | 16 |
| apps/frontend/src/components/portal/portal-mood-checkin.tsx | 207 | 0 | 2 |
| apps/frontend/src/components/portal/portal-primary-action.tsx | 31 | 0 | 1 |
| apps/frontend/src/components/portal/portal-quick-actions.tsx | 184 | 0 | 1 |
| apps/frontend/src/components/portal/portal-splash-screen.tsx | 906 | 0 | 2 |
| apps/frontend/src/components/portal/portal-upcoming-section.tsx | 124 | 0 | 2 |
| apps/frontend/src/components/portal/portal-welcome-hero.tsx | 202 | 0 | 2 |
| apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx | 242 | 1 | 6 |
| apps/frontend/src/components/portal/screens/portal-content-screen.tsx | 16 | 0 | 3 |
| apps/frontend/src/components/portal/screens/portal-family-screen.tsx | 13 | 0 | 1 |
| apps/frontend/src/components/portal/screens/portal-finance-screen.tsx | 12 | 0 | 2 |
| apps/frontend/src/components/portal/screens/portal-home-screen.tsx | 92 | 0 | 5 |
| apps/frontend/src/components/portal/screens/portal-profile-screen.tsx | 7 | 0 | 3 |
| apps/frontend/src/components/providers/query-provider.tsx | 33 | 0 | 0 |
| apps/frontend/src/components/providers/theme-provider.tsx | 11 | 0 | 0 |
| apps/frontend/src/lib/api-errors.ts | 12 | 0 | 0 |
| apps/frontend/src/lib/api.ts | 98 | 0 | 0 |
| apps/frontend/src/lib/offline-sync.ts | 69 | 1 | 0 |
| apps/frontend/src/lib/paciente-payload.ts | 96 | 0 | 0 |
| apps/frontend/src/lib/private-download.ts | 13 | 1 | 0 |
| apps/frontend/src/lib/profissional-label.ts | 17 | 0 | 0 |
| apps/frontend/src/lib/sound-effects.ts | 271 | 0 | 0 |
| apps/frontend/src/lib/utils.ts | 57 | 0 | 0 |
| apps/frontend/src/types/agenda.ts | 22 | 0 | 0 |
| apps/frontend/src/types/agendamento.ts | 14 | 0 | 0 |
| apps/frontend/src/types/dashboard.ts | 54 | 0 | 0 |
| apps/frontend/src/types/index.ts | 8 | 0 | 0 |
| apps/frontend/src/types/paciente.ts | 95 | 0 | 0 |
| apps/frontend/src/types/plano-terapeutico.ts | 25 | 0 | 0 |
| apps/frontend/src/types/profissional.ts | 39 | 0 | 0 |
| apps/frontend/src/types/prontuario.ts | 15 | 0 | 0 |
| apps/landingpage/src/app/layout.tsx | 22 | 0 | 0 |
| apps/landingpage/src/app/page.tsx | 272 | 1 | 10 |
| apps/landingpage/src/components/About.tsx | 90 | 0 | 2 |
| apps/landingpage/src/components/Blog.tsx | 258 | 0 | 5 |
| apps/landingpage/src/components/CTA.tsx | 60 | 0 | 2 |
| apps/landingpage/src/components/ChatbotWidget.tsx | 250 | 2 | 7 |
| apps/landingpage/src/components/CtaBanner.tsx | 71 | 0 | 2 |
| apps/landingpage/src/components/DoctorCard.tsx | 50 | 0 | 0 |
| apps/landingpage/src/components/Faq.tsx | 100 | 0 | 1 |
| apps/landingpage/src/components/Features.tsx | 67 | 0 | 0 |
| apps/landingpage/src/components/FloatingIcons.tsx | 63 | 0 | 0 |
| apps/landingpage/src/components/Footer.tsx | 142 | 0 | 0 |
| apps/landingpage/src/components/FounderPortrait.tsx | 12 | 0 | 1 |
| apps/landingpage/src/components/GradientButton.tsx | 51 | 0 | 1 |
| apps/landingpage/src/components/Header.tsx | 99 | 0 | 8 |
| apps/landingpage/src/components/Hero.tsx | 116 | 0 | 3 |
| apps/landingpage/src/components/HeroVisual.tsx | 30 | 0 | 4 |
| apps/landingpage/src/components/Infrastructure.tsx | 79 | 0 | 0 |
| apps/landingpage/src/components/InteractiveBrandLogo.tsx | 15 | 0 | 3 |
| apps/landingpage/src/components/LandingMascot.tsx | 100 | 0 | 1 |
| apps/landingpage/src/components/Navbar.tsx | 176 | 0 | 13 |
| apps/landingpage/src/components/ParallaxSection.tsx | 52 | 0 | 1 |
| apps/landingpage/src/components/Preloader.tsx | 91 | 0 | 0 |
| apps/landingpage/src/components/ReferenceLanding.tsx | 419 | 0 | 2 |
| apps/landingpage/src/components/Results.tsx | 93 | 0 | 2 |
| apps/landingpage/src/components/SectionTitle.tsx | 56 | 0 | 0 |
| apps/landingpage/src/components/ServiceCard.tsx | 40 | 0 | 0 |
| apps/landingpage/src/components/Services.tsx | 63 | 0 | 1 |
| apps/landingpage/src/components/Specialties.tsx | 138 | 0 | 4 |
| apps/landingpage/src/components/StatisticCard.tsx | 61 | 0 | 0 |
| apps/landingpage/src/components/Stats.tsx | 181 | 0 | 2 |
| apps/landingpage/src/components/Team.tsx | 51 | 0 | 0 |
| apps/landingpage/src/components/TestimonialCard.tsx | 102 | 0 | 2 |
| apps/landingpage/src/components/TrustBar.tsx | 23 | 0 | 0 |
| apps/landingpage/src/lib/utils.ts | 7 | 0 | 0 |
| apps/portal-app/src/App.tsx | 364 | 0 | 8 |
| apps/portal-app/src/lib/utils.ts | 13 | 0 | 0 |
| apps/portal-app/src/main.tsx | 14 | 0 | 0 |
| apps/portal-app/src/vite-env.d.ts | 2 | 0 | 0 |

Integrações: Gemini; WhatsApp Web com sessão Chromium; SMTP Nodemailer; ViaCEP; links externos Wordwall/YouTube e lojas futuras. `NEXT_PUBLIC_*` exige rebuild. Saúde/URLs verificadas em evidências de testes.

## Processos automáticos e áreas sem entrada direta

`ScheduleModule.forRoot` e Bull estão registrados, mas a busca em todo `apps/backend/src` não encontrou `@Cron`, `@Processor`, `@Process` ou jobs de lembrete. `setInterval` do frontend faz relógio/polling; PM2 reinicia processos. Não confundir com automação de consultas.

APIs de laudos, materiais, auditoria e vários subrecursos não possuem página dedicada; a ausência de chamada literal não prova ausência absoluta (URLs dinâmicas estão listadas no mapa). Fontes antigas de landing coexistem com `ReferenceLanding`; código não importado não é funcionalidade publicada.

Inventário de endpoints e ligação frontend/backend: [06](06-mapeamento-fluxos.md). Todos os eventos UI: [anexo](evidencias/02-eventos-ui.md).
