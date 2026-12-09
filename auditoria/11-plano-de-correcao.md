# 11 — Plano de correção e evolução

Autorização: após o pedido original AUDIT_ONLY, o usuário autorizou **criar o plano ao fim e começar a implementação**. Os achados/evidências anteriores ficam preservados. A implementação começa no checkout e será validada em sandbox; não inclui alteração automática de dados nem publicação na VPS.

## Ordem, dependências e critérios de aceite

| Lote | Prioridade | Achados/requisitos | Trabalho | Complexidade | Dependências | Aceite e regressão |
|---|---|---|---|---|---|---|
| 1 | P0 | A01/A03 | Restringir mutação de profissionais e bloquear nested writes; impressão escapa dados do modelo | Média | Contratos atuais de cadastro/perfil/contrato | Perfil financeiro não altera profissional; objeto usuario rejeitado; administração mantém atualização; HTML é texto |
| 2 | P0 | A02/A06/A07/A19/A32/A35 | Matriz integral de papéis/ações; DTOs; tentativas de login; credenciais/convites/revogação; trilha do servidor | Alta | Lote 1, política de papéis | Tabela de perfis/rotas aprovada; campos indevidos 400; acesso indevido 403; revogação e 429 testados |
| 3 | P0 | A04/A05/A30 | Segredos/sessões fora do histórico de distribuição; patches compatíveis e revisão de advisories | Alta | Backup, canal de credenciais e lock reprodutível | Scanner de segredo e versão; zero advisory alcançável sem mitigação aceita; build/regressão; sem expor credenciais |
| 4 | P1 | A08/A09/A24/A39/A40 | Unificar storage, compensar falhas, modelos/selfies/downloads e documento físico real | Alta | Lotes 1–2 e política de retenção | Upload/download em temporário; arquivo existente; usuário alheio/anônimo negado; nenhuma perda de arquivo legado |
| 5 | P1 | A10–A14/A20–A23/A27 | Agenda/frequência/contrato/caixa/ponto/financeiro atômicos, idempotentes e com calendário correto | Alta | Regras financeiras, migrações revisadas e sandbox | Corridas, falhas injetadas, retries e fronteiras de datas não produzem duplicidade/estado parcial |
| 6 | P1 | A15/A16/A17/A18/A41 | Offline por autor, paginação/busca, updates e onboarding de famílias | Alta | Lotes 2/5 e compatibilidade de rascunhos | Mais de 20 pacientes; troca de conta; duas abas; perda de resposta; convite por família e isolamento |
| 7 | P1 | A28/A29/A31/A38 | Queries/cursor, lint e CI, métricas e recuperação completa | Média/alta | Contratos de API estáveis e dados sintéticos | Lint não interativo; mensagens recentes; baseline de desempenho; restauração com hashes de anexos |
| 8 | P2 | A25/A26/A33/A34/A36/A37/A42/A43 + GAP-01–07 | Protocolos, documentos/exportações, automações, integrações, experiência e app mobile | Alta | Lotes anteriores, revisão clínica e credenciais reais | Rastreabilidade ponta a ponta para cada requisito; arquivo real, provedor real em homologação autorizada e estados honestos |
| 9 | P3 | R13 | Indicadores de capacidade/retensão e produto | Média | Dados íntegros e autorização | Indicadores auditáveis e sem exposição indevida |

## Procedimento por lote

1. Registrar teste que reproduz o achado no snapshot, com dependências externas substituídas ou ambiente isolado.
2. Fazer alteração pequena e revisar contratos de todos os consumidores afetados.
3. Executar testes de regressão e compilação no sandbox, sem sobrescrever builds publicados.
4. Registrar status no documento de implementação, distinguindo corrigido localmente, testado, publicado e pendente.
5. Antes de migração ou release, preparar backup completo e plano de rollback; preservar o histórico mais recente da VPS.

## Continuidade

A implementação inicial não fecha automaticamente os 43 achados e não altera o percentual do ROADMAP_100.md. Tarefa marcada exige validação específica. Itens de instrumento clínico dependem de revisão profissional e não podem ser considerados concluídos só por fórmula no código.

Registros de execução: `13-implementacao-iniciada.md` após o snapshot.

## Andamento em 18/11/2026

Lote 1 implementado e validado no sandbox. Lote 2 parcialmente implementado:
limites de autenticação, rotação/revogação de refresh, senha individual, perfil por
especialidade e escopo clínico N:N receberam testes. Regra confirmada pelo usuário:
profissional acessa pacientes vinculados; coordenação/direção acessam todos;
um paciente pode ter vários profissionais. DTOs integrais, convites e trilha
automática do servidor ainda não estão concluídos.

Também foram antecipadas proteções de arquivos do lote 4 e atomicidade do PTS do
lote 5. Integração HTTP/SQL sintética: 116 verificações aprovadas; builds NestJS e
Next.js aprovados. Correções ainda não publicadas. Detalhes e limites no relatório 13.

## Atualização de prioridade — 08/12/2026

O usuário autorizou criar seu administrador e cadastros sintéticos na VPS, percorrer
o atendimento e apresentar os problemas após os testes. O código não foi publicado
nesta rodada. Os testes HTTPS encontraram 13 grupos de problemas (34 critérios
reprovados em 128). Ver o [relatório com reprodução e critérios de aceite](14-validacao-fluxo-atendimento-2026-12-08.md).

Priorizar bloqueio de ficha alheia, acesso clínico da recepção e edição de evolução
de outro autor (F01–F03), seguido do perfil correto por especialidade e suporte
explícito a médico, chamada/encerramento e documentos reais. Corrigir persistência
de responsáveis e regras de intervalo/transição antes de aprovar o fluxo completo.
Onboarding pelo formulário, trilha automática e E2E visual continuam pendentes.
