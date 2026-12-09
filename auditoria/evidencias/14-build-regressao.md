# Compilação e regressões após autenticação

18/11/2026. Sandbox /root/conectar-audit-work/20261117. Sem acesso ao banco real ou alteração de serviço publicado.

```sh
cd /root/conectar-audit-work/20261117/apps/backend && node node_modules/@nestjs/cli/bin/nest.js build && cd ../.. && node scripts/verify-audit-security.cjs && node scripts/verify-auth-lifecycle.cjs && node scripts/verify-portal-scope.cjs && node scripts/verify-cadastro-contracts.cjs && node scripts/verify-communications-delivery.cjs
```

Exit: 0

```text
PASS: 126 verificações de autorização, nested writes, transação e impressão segura (somente memória).
PASS lifecycle: rotação, rollback simulado, expiração, contas desativadas, uso único, logout por titular e revogação em troca de senha/desativação.
PASS HTTP local: login/responsável bloqueados na sexta tentativa, refresh na 31ª; IPs distintos não compartilham limite. Sem banco e sem envio externo.
Portal: isolamento por criança, campos de resposta e acesso administrativo validados.
PASS: 8 parentescos, DTO estrito, listas clínicas, CPF opcional, nome de profissional e data inválida
PASS provider acceptance, SMTP failure, rejected simulation, offline failure and one log per attempt (mock providers; no external messages).


```
