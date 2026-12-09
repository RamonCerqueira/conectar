# 03 — Auditoria de backend

Foram inventariados 26 módulos NestJS, 183 operações HTTP e os gateways. O guard JWT é global; a presença de autenticação não resolve autorização por perfil, propriedade e ação. O `ValidationPipe` só garante validação para DTOs de classe compatíveis. `any` e objetos literais são insuficientes, conforme a documentação oficial do NestJS.

## Evidências principais

- A01/A02/A07: mutações relacionais, permissões e validações; falhas reproduzidas em unidade sem banco.
- A10–A14/A20–A23: integridade transacional, concorrência, cálculo e datas.
- A24/A25/A36/A41: fluxo clínico, automações e onboarding sem implementação completa identificada.
- A32/A35: sessões e trilha de auditoria.
- A43: dependências externas não homologadas.

## Verificação por módulo

| Módulo | Operações HTTP | Inspeção | Validação funcional |
|---|---:|---|---|
| agenda | 14 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| arquivos | 5 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| audit | 3 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| auth | 5 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| avaliacoes | 4 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| chat | 5 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| comunicacao | 16 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| contratos | 11 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| dashboard | 5 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| escolar | 8 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| exercicios | 4 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| financeiro | 22 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| frequencia | 4 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| ia | 7 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| laudos | 7 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| materiais | 4 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| notificacoes | 4 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| pacientes | 11 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| plano-terapeutico | 4 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| ponto | 11 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| profissionais | 5 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| prontuarios | 4 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| relatorios | 3 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| salas | 10 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| usuarios | 6 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |
| websocket | 0 | Métodos, bodies, acesso Prisma e consumidores no mapa 06 | NAO_VALIDADO ponta a ponta; detalhes e achados no 09 |

## Exceções, API e código não integrado

Prisma é usado predominantemente por métodos tipados e SQL parametrizado; as duas consultas `$queryRaw` identificadas usam template tags, sem `Unsafe` encontrado. Isso reduz vetores de SQL injection nesses pontos, mas não aprova o sistema inteiro. Não foram executados payloads destrutivos.

Consultas `findUnique` que retornam null e erros genéricos não são mapeados consistentemente para 404/400/409; vários services deixam exceção Prisma chegar ao Nest como 500. Rotas com `@Body any` tornam a especificação Swagger incompleta. GET de chat marca leitura e GET de modelos/passos pode fazer seed: leituras autenticadas não foram disparadas indiscriminadamente.

`AgendaGateway` e `ChatGateway` compartilham namespace `/`. A autenticação de middleware instalada pelo chat pode alcançar o mesmo servidor; não foi afirmado que toda conexão de agenda é anônima. Ainda é necessário revisar conta ativa, papéis, salas e alcance dos broadcasts. Métodos de emissão financeira/notificação sem consumidores não foram contados como fluxos ativos aprovados.

Health `GET /api` foi verificado com banco e retornou OK. HTTP 401 sem token em 12 recursos foi comprovado. As operações de negócio permanecem sujeitas a E2E e testes de persistência isolados, não repetidos em produção.
