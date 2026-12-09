# Médico e perfis — sandbox independente 08/12/2026

Exit: 1

```text
Cliente Prisma isolado confirmado
Prisma schema loaded from prisma/schema.prisma

✔ Generated Prisma Client (v6.19.2) to ./../../node_modules/.pnpm/@prisma+client@6.19.2_prisma@6.19.2_typescript@5.9.3__typescript@5.9.3/node_modules/@prisma/client in 538ms

Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)

Tip: Want to turn off tips and other hints? https://pris.ly/tip-4-nohints

Found 1 error(s).

warn The configuration property `package.json#prisma` is deprecated and will be removed in Prisma 7. Please migrate to a Prisma config file (e.g., `prisma.config.ts`).
For more information, see: https://pris.ly/prisma-config

[96msrc/modules/profissionais/profissionais.service.ts[0m:[93m11[0m:[93m28[0m - [91merror[0m[90m TS2339: [0mProperty 'MEDICO' does not exist on type '{ ADMINISTRADOR: "ADMINISTRADOR"; DIRETOR: "DIRETOR"; COORDENADOR: "COORDENADOR"; RECEPCAO: "RECEPCAO"; FINANCEIRO: "FINANCEIRO"; PSICOLOGO: "PSICOLOGO"; PSICOPEDAGOGO: "PSICOPEDAGOGO"; ... 5 more ...; PAIS: "PAIS"; }'.

[7m11[0m   ['MEDICO', PerfilUsuario.MEDICO],
[7m  [0m [91m                           ~~~~~~[0m


```

## Reexecução após incluir schema.prisma no envio ao sandbox

Exit: 0

```text
Prisma schema loaded from prisma/schema.prisma

✔ Generated Prisma Client (v6.19.2) to ./../../node_modules/.pnpm/@prisma+client@6.19.2_prisma@6.19.2_typescript@5.9.3__typescript@5.9.3/node_modules/@prisma/client in 568ms

Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)

Tip: Interested in query caching in just a few lines of code? Try Accelerate today! https://pris.ly/tip-3-accelerate

PASS: 186 verificações de permissões, projeção financeira, auditoria, cadastro/senha individual, nested writes, transação e impressão segura (somente memória).
Banco vazio de teste migrado; dados de produção não foram copiados.
API e Redis isolados iniciados.
PASS vínculos N:N: paciente compartilhado acessível por A/B; coordenação acessa todos; buscas, contagens, autoria e IDs alheios protegidos.
PASS documentos: compartilhamento legítimo N:N, bloqueio de arquivo alheio, anti-reatribuição e limpeza de multipart recusado.
PASS PostgreSQL real isolado: histórico e meta revertem juntos sob falha injetada; ambos os profissionais vinculados podem colaborar.
PASS cadastro em PostgreSQL: responsáveis/diagnósticos persistem com IDs e portal preservados; IDs alheios/campos extras rejeitados; rollback e limite concorrente de cinco confirmados.
PASS auditoria automática: login, acesso, alteração e 403 com identidade do servidor; responsável sem FK de funcionário; senha/token/conteúdo clínico ausentes da trilha.
PASS médico: perfil próprio, senha individual, vínculo obrigatório, sigilo entre pacientes/autores e conta inativa fora da seleção de profissionais.
PASS sessão em PostgreSQL: um sucessor em corrida de refresh; falha de insert reverte consumo; senha/desativação revogam refresh tokens.
CLINICAL_SCOPE_INTEGRATION_PASS: 165 verificações HTTP/SQL com dados exclusivamente sintéticos. Nenhum envio externo.
Banco sintético removido; processos isolados encerrados.
warn The configuration property `package.json#prisma` is deprecated and will be removed in Prisma 7. Please migrate to a Prisma config file (e.g., `prisma.config.ts`).
For more information, see: https://pris.ly/prisma-config

┌─────────────────────────────────────────────────────────┐
│  Update available 6.19.2 -> 8.0.0-rc.42                 │
│                                                         │
│  This is a major update - please follow the guide at    │
│  https://pris.ly/d/major-version-upgrade                │
│                                                         │
│  Run the following to update                            │
│    npm i --save-dev prisma@latest                       │
│    npm i @prisma/client@latest                          │
└─────────────────────────────────────────────────────────┘

```

## backend final

Exit: 0

```text
PASS: 186 verificações de permissões, projeção financeira, auditoria, cadastro/senha individual, nested writes, transação e impressão segura (somente memória).
Banco vazio de teste migrado; dados de produção não foram copiados.
API e Redis isolados iniciados.
PASS vínculos N:N: paciente compartilhado acessível por A/B; coordenação acessa todos; buscas, contagens, autoria e IDs alheios protegidos.
PASS documentos: compartilhamento legítimo N:N, bloqueio de arquivo alheio, anti-reatribuição e limpeza de multipart recusado.
PASS PostgreSQL real isolado: histórico e meta revertem juntos sob falha injetada; ambos os profissionais vinculados podem colaborar.
PASS cadastro em PostgreSQL: responsáveis/diagnósticos persistem com IDs e portal preservados; IDs alheios/campos extras rejeitados; rollback e limite concorrente de cinco confirmados.
PASS auditoria automática: login, acesso, alteração e 403 com identidade do servidor; responsável sem FK de funcionário; senha/token/conteúdo clínico ausentes da trilha.
PASS médico: perfil próprio, senha individual, vínculo obrigatório, sigilo entre pacientes/autores e conta inativa fora da seleção de profissionais.
PASS sessão em PostgreSQL: um sucessor em corrida de refresh; falha de insert reverte consumo; senha/desativação revogam refresh tokens.
PASS migração de legado: perfil padrão de médico corrigido e escolha administrativa explícita preservada.
CLINICAL_SCOPE_INTEGRATION_PASS: 170 verificações HTTP/SQL com dados exclusivamente sintéticos. Nenhum envio externo.
Banco sintético removido; processos isolados encerrados.

```
