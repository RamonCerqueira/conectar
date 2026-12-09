# 08 — Performance e estabilidade

## Fatos estáticos

- SalasService.findAll: consulta de agendamentos por sala (N+1).
- FinanceiroService.getPrevisaoDRE: doze leituras mensais mais bases de contratos/equipe.
- DashboardService: agregações paralelas mais loop de seis meses; leituras repetidas entre cartões.
- Relatórios: arrays completos de lançamentos/agendamentos reduzidos em JavaScript.
- Auditoria, frequência, financeiro e documentos: listagens sem limite/cursor em vários endpoints.
- Chat: take 100 com ordenação crescente, sem cursor para mais recentes.
- Portal: sete requisições acopladas em Promise.all; ausência de degradação por recurso.
- IA: chamadas fetch em vários métodos sem timeout; alguns catches devolvem texto de indisponibilidade dentro de resposta de sucesso.
- SQLite/cache Chromium do WhatsApp e arquivos físicos precisam de monitoramento/limpeza; consumo futuro não foi medido.

## Concorrência e resiliência

Agenda, contratos, caixa, ponto, PTS, repasses e fila offline possuem riscos documentados em A10–A23. Não foi realizado stress em produção. A deduplicação por descrição/texto financeiro não substitui restrição única ou lock. Chamadas externas devem ter timeout, sinalização de falha e retries limitados com idempotência. WhatsApp/email já distinguem falha do provedor de sucesso no backend; Gemini indisponível é reportado pelo serviço, mas há wrappers com fallback a revisar.

Os processos PM2 observados estão online e Redis/Postgres ativos. Isso é disponibilidade momentânea, não demonstra estabilidade contínua, recuperação de desastre ou ausência de leak de memória. Nenhum heap profile foi coletado. O Node instalado é 20.18.0; compatibilidade e ciclo de suporte precisam de revisão na manutenção de runtime, sem atualização realizada nesta auditoria.

## Medição

Tempos dos GETs públicos estão em [HTTP](evidencias/07-http-publico.md). Amostras únicas incluem rede do cliente e não são p95/p99 ou SLA do servidor. Estatísticas PostgreSQL estão em evidências, sem EXPLAIN ANALYZE nem extração de queries com dados pessoais. Tabelas atuais pequenas não validam escala futura.

## Plano de medição recomendado

Ambiente isolado com dados sintéticos de 10k pacientes/histórico volumoso; medir paginação, buscas, agenda, dashboard e geração documental, com concorrência representativa. Coletar planos, consultas por requisição, p50/p95, memória e erros; só então definir índices/agregações/cache. Falhas externas devem ser injetadas sem envio de mensagem real. Não usar números de ganho genéricos como resultado deste projeto.
