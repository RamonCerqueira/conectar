# 10 — Melhorias e novas funcionalidades

Correções obrigatórias estão separadas de evolução opcional. Complexidade é relativa, não prazo contratado.

## R01 — Autorização e DTOs

| Campo | Proposta |
|---|---|
| id | R01 |
| name | Autorização e DTOs |
| category | Obrigatória |
| current_problem | A01/A02/A07/A35 |
| proposed_solution | Matriz central por papel/ação e DTOs de entrada, sem relações livres |
| expected_benefit | Reduz alteração indevida e vazamento entre equipes |
| business_impact | ALTO |
| technical_complexity | Alta |
| priority | P0 |
| dependencies | Contratos de frontend e matriz de perfis |

## R02 — Impressão segura

| Campo | Proposta |
|---|---|
| id | R02 |
| name | Impressão segura |
| category | Obrigatória |
| current_problem | A03 |
| proposed_solution | Escape contextual/DOM seguro para modelos |
| expected_benefit | Evita script armazenado na impressão |
| business_impact | ALTO |
| technical_complexity | Baixa |
| priority | P0 |
| dependencies | Regressão de impressão |

## R03 — Segredos e sessões

| Campo | Proposta |
|---|---|
| id | R03 |
| name | Segredos e sessões |
| category | Obrigatória |
| current_problem | A04/A05/A06/A19/A32 |
| proposed_solution | Credenciais fora do Git, convites, rate limit e revogação |
| expected_benefit | Reduz sequestro/abuso de contas |
| business_impact | ALTO |
| technical_complexity | Média |
| priority | P0 |
| dependencies | Canal seguro e plano de rotação |

## R04 — Dependências e runtime

| Campo | Proposta |
|---|---|
| id | R04 |
| name | Dependências e runtime |
| category | Obrigatória |
| current_problem | A30 |
| proposed_solution | Analisar reachability e atualizar versões suportadas em sandbox |
| expected_benefit | Reduz exposição a advisories e fragilidade operacional |
| business_impact | ALTO |
| technical_complexity | Alta |
| priority | P0 |
| dependencies | Lockfile reprodutível e testes |

## R05 — Documentos privados

| Campo | Proposta |
|---|---|
| id | R05 |
| name | Documentos privados |
| category | Obrigatória |
| current_problem | A08/A09/A24/A39/A40 |
| proposed_solution | Storage único, geração real e download autorizado por categoria |
| expected_benefit | Documentos disponíveis com sigilo |
| business_impact | ALTO |
| technical_complexity | Alta |
| priority | P1 |
| dependencies | Política de acesso, migração de arquivos |

## R06 — Integridade financeira/agenda

| Campo | Proposta |
|---|---|
| id | R06 |
| name | Integridade financeira/agenda |
| category | Obrigatória |
| current_problem | A10–A14/A20–A23 |
| proposed_solution | Transações, locks, idempotência, cálculo no servidor e fuso |
| expected_benefit | Evita cobrança duplicada/estado parcial |
| business_impact | ALTO |
| technical_complexity | Alta |
| priority | P1 |
| dependencies | Testes concorrentes isolados e migrações revisadas |

## R07 — Offline por identidade

| Campo | Proposta |
|---|---|
| id | R07 |
| name | Offline por identidade |
| category | Obrigatória |
| current_problem | A15/A16 |
| proposed_solution | Fila por autor, merge e idempotency key |
| expected_benefit | Evita autoria incorreta, duplicação e perda |
| business_impact | ALTO |
| technical_complexity | Alta |
| priority | P1 |
| dependencies | Contrato de API e migração de rascunhos |

## R08 — Cadastros completos

| Campo | Proposta |
|---|---|
| id | R08 |
| name | Cadastros completos |
| category | Obrigatória |
| current_problem | A17/A18/A41 |
| proposed_solution | Busca paginada, updates explícitos e convite responsável |
| expected_benefit | Viabiliza operação com novas famílias e volume |
| business_impact | ALTO |
| technical_complexity | Média |
| priority | P1 |
| dependencies | DTOs, portal e autenticação |

## R09 — Clínica e documentos

| Campo | Proposta |
|---|---|
| id | R09 |
| name | Clínica e documentos |
| category | Evolução funcional |
| current_problem | A24/A25/A26 |
| proposed_solution | Protocolos/escores revisados, laudos/dossiê e XLSX/PDF reais |
| expected_benefit | Melhora entrega clínica e relatórios |
| business_impact | ALTO |
| technical_complexity | Alta |
| priority | P2 |
| dependencies | Revisão clínica dos instrumentos e modelos |

## R10 — Automações

| Campo | Proposta |
|---|---|
| id | R10 |
| name | Automações |
| category | Evolução funcional |
| current_problem | A36/GAP-01–07 |
| proposed_solution | Lembretes, reposição, lista de espera, evasão e notificações |
| expected_benefit | Reduz trabalho manual e faltas |
| business_impact | ALTO |
| technical_complexity | Alta |
| priority | P2 |
| dependencies | Regras, filas e provedores homologados |

## R11 — Observabilidade e recuperação

| Campo | Proposta |
|---|---|
| id | R11 |
| name | Observabilidade e recuperação |
| category | Melhoria técnica |
| current_problem | A28/A31/A38 |
| proposed_solution | Lint/testes CI, métricas, alertas e restauração ensaiada |
| expected_benefit | Reduz regressão e tempo de recuperação |
| business_impact | ALTO |
| technical_complexity | Média |
| priority | P1 |
| dependencies | Sandbox e backup completo |

## R12 — Acessibilidade e mobile

| Campo | Proposta |
|---|---|
| id | R12 |
| name | Acessibilidade e mobile |
| category | Melhoria UX |
| current_problem | A33/A34/A37/A42 |
| proposed_solution | Fluxos honestos, estados por recurso, zoom/foco e app real |
| expected_benefit | Melhora autonomia e reduz suporte |
| business_impact | MEDIO |
| technical_complexity | Média/alta |
| priority | P2 |
| dependencies | Testes em dispositivos e API integrada |

## R13 — Gestão de capacidade e retenção

| Campo | Proposta |
|---|---|
| id | R13 |
| name | Gestão de capacidade e retenção |
| category | Oportunidade comercial |
| current_problem | Base clínica/agenda confiável |
| proposed_solution | Indicadores reais de ocupação, espera e continuidade de tratamento |
| expected_benefit | Ajuda planejamento e operação sem inventar faturamento |
| business_impact | MEDIO |
| technical_complexity | Média |
| priority | P3 |
| dependencies | Acesso mínimo, dados confiáveis e validação de negócio |
