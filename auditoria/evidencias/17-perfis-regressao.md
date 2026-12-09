# Regressão de perfis e proteção de dados

18/11/2026. Sandbox; unidades/handlers com mocks e HTTP local de throttling; sem banco real. Inclui rotas com variação de caixa.

```sh
cd /root/conectar-audit-work/20261117 && node scripts/verify-audit-security.cjs && node scripts/verify-auth-lifecycle.cjs && node scripts/verify-clinical-integrity.cjs && cd apps/backend && node node_modules/@nestjs/cli/bin/nest.js build && cd ../.. && node scripts/verify-portal-scope.cjs && node scripts/verify-cadastro-contracts.cjs && node scripts/verify-communications-delivery.cjs
```

Exit: 0

```text
PASS: 169 verificações de permissões, projeção financeira, auditoria, cadastro/senha individual, nested writes, transação e impressão segura (somente memória).
PASS lifecycle: rotação, rollback simulado, expiração, contas desativadas, uso único, logout por titular e revogação em troca de senha/desativação.
PASS HTTP local: login/responsável bloqueados na sexta tentativa, refresh na 31ª; IPs distintos não compartilham limite. Sem banco e sem envio externo.
PASS PTS: DTO real rejeita progresso/nota/campos inválidos; atualização e histórico na mesma transação; rollback simulado em ambas as etapas. Sem banco real.
Portal: isolamento por criança, campos de resposta e acesso administrativo validados.
PASS: 8 parentescos, DTO estrito, listas clínicas, CPF opcional, nome de profissional e data inválida
PASS provider acceptance, SMTP failure, rejected simulation, offline failure and one log per attempt (mock providers; no external messages).


```
