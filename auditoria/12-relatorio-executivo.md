# 12 — Relatório executivo

**Situação: sistema publicado e com módulos reais, mas sem evidência suficiente para aprovação integral de produção. Há 43 achados: 2 críticos, 27 altos, 13 médios e 1 baixo.** Não foi identificado incidente real nesta auditoria; riscos e falhas de código não equivalem a exploração comprovada.

## Escopo e números verificáveis

- 26 módulos NestJS; 183 operações HTTP; 5 eventos Socket.IO; 43 modelos e 44 tabelas com migrations.
- 168 fontes frontend, 164 chamadas diretas de API e 783 atributos de eventos catalogados.
- Catálogo de 204 unidades de fluxo: 183 HTTP + 5 sockets + 9 locais + 7 requisitos ausentes.
- Status desse catálogo: **1 CONSISTENTE** (saúde com banco), **7 PARCIAIS**, **1 CRITICO**, **7 INEXISTENTES** e **188 NÃO VALIDADOS** integralmente. Não é percentual de produto entregue; é o resultado estrito da rastreabilidade/testes desta auditoria.
- 49 verificações planejadas: **34 aprovadas no escopo observado, 10 falharam e 5 não executadas**. Oito falhas vieram de cenários sintéticos de negócio/segurança; duas são execução de lint sem configuração. Build anterior e testes anteriores não foram recontados.
- Zero órfãos observados em 42 FKs e duas referências lógicas consultadas. Não comprova prevenção de futuros órfãos ou atomicidade de negócios.
- OSV: 1495 pares nome/versão do lockfile consultados, 56 com advisories e 162 IDs distintos. Inclui dev; explorabilidade e alcance de cada advisory não foram comprovados.

[Métricas completas](evidencias/12-metricas.md), [registro de testes](07-testes-e-validacoes.md), [fluxos com 20 campos](06-mapeamento-fluxos.md).

## O que corrigir primeiro

1. **A01:** restringir alterações de profissionais e impedir escrita relacional que alcance conta/perfil de usuário.
2. **A03:** eliminar interpolação HTML insegura na impressão de modelos persistidos.
3. **A02/A06/A07/A19/A32/A35:** autorização integral, DTOs, proteção de login/credenciais e trilha confiável.
4. **A04/A05/A30:** tratar segredos/sessões versionadas e advisories de componentes publicados. Exposição precisa ser reduzida sem atualização cega de major version.
5. **A08/A10–A16/A20–A23:** impedir arquivo inacessível, falha parcial, cobrança duplicada e autoria offline incorreta.

## Respostas às perguntas finais

| Pergunta | Resposta com limite de evidência |
|---|---|
| Estrutura consistente? | Monorepo/módulos/schema identificáveis; há divergências de autorização, arquivos e app mobile separado. |
| Todas as funcionalidades implementadas? | Não. Sete requisitos completos não foram encontrados e outros são parciais. |
| Todas integradas? | Não. Há controles locais sem persistência e destinos documentais sem arquivo gerado. |
| Todos os fluxos têm início e destino? | Catálogo descreve início/destino esperado; vários não possuem destino implementado ou validado. |
| Podem quebrar no meio? | Sim: contratos/parcelas, status/faturamento, storage, portal e offline. |
| Podem deixar inconsistência? | Sim, por desenho sem transação/idempotência; meta falhou em unidade. Não foi alterado banco real para comprovar dano. |
| Problemas de segurança? | Sim: dois críticos e vários altos, com evidência estática/unidade e advisories condicionais. |
| Problemas de performance? | Padrões de N+1, listas ilimitadas e agregação em memória; carga e latência de negócio não validadas. |
| Frontend/backend corretos? | Há muitas chamadas reais, porém paginação, updates aninhados, exportações, documentos e permissões divergem. |
| Banco atende às necessidades? | Entidades principais existem; faltam constraints/relações/regras para alguns requisitos e concorrência. |
| Preparado para produção? | Disponibilidade HTTP foi verificada; aprovação integral para dados clínicos não é recomendada enquanto P0/P1 e E2E estiverem pendentes. |
| Correções imediatas? | Lotes 1–3 do plano, seguidos de integridade e armazenamento. |
| Funcionalidades a implementar? | Automações, reposição/evasão/espera, RH documental, assinatura externa, dossiê; laudos, protocolos e relatórios completos. |
| Melhorias prioritárias? | Testes/CI, paginação, observabilidade, recuperação e acessibilidade. |
| Novidades com valor? | Indicadores confiáveis de capacidade/retensão após consolidar segurança e dados; mobile real após homologação. |

## Limitações e decisão

A auditoria realizou inspeção estrutural e de caminhos de código em todos os módulos inventariados, consultas read-only de metadados/contagens e testes seguros documentados. Não realizou ensaio de todos os cliques, E2E autenticado, testes de persistência novos, exploração de CVEs, carga, conformidade legal/clínica ou restauração. Os cenários correspondentes são NÃO VALIDADOS, nunca aprovados por existir código ou por compilar.

A execução documental das 12 fases está concluída com essas limitações explícitas; a validação integral do produto continua pendente. As 332 entradas de implementação da baseline não foram alteradas durante o snapshot. O usuário autorizou começar reparos após este relatório; execução e validações posteriores ficam em documento separado, sem apagar os resultados originais.

## Documentos gerados

1. [Inventário geral](01-inventario-geral.md)
2. [Frontend](02-auditoria-frontend.md)
3. [Backend](03-auditoria-backend.md)
4. [Banco](04-auditoria-banco-dados.md)
5. [Segurança](05-auditoria-seguranca.md)
6. [Mapeamento de fluxos](06-mapeamento-fluxos.md)
7. [Testes e validações](07-testes-e-validacoes.md)
8. [Performance](08-auditoria-performance.md)
9. [Problemas e inconsistências](09-problemas-e-inconsistencias.md)
10. [Melhorias](10-melhorias-e-novas-funcionalidades.md)
11. [Plano de correção](11-plano-de-correcao.md)
12. [Este relatório executivo](12-relatorio-executivo.md)

Os arquivos em `evidencias/` contêm comandos, resultados e referências. Não incluem dump de dados dos pacientes, tokens de acesso ou valores de ambiente de produção.
