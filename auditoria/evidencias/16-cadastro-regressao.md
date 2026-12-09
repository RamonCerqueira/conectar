# Cadastro seguro de profissional e regressões

18/11/2026. Classes/handlers reais com dependências em memória, HTTP efêmero local para throttling e compilação NestJS em sandbox. Sem persistência real.

```sh
cd /root/conectar-audit-work/20261117 && node scripts/verify-audit-security.cjs && node scripts/verify-auth-lifecycle.cjs && node scripts/verify-clinical-integrity.cjs && cd apps/backend && node node_modules/@nestjs/cli/bin/nest.js build
```

Exit: 0

```text
PASS: 139 verificações de autorização, nested writes, transação e impressão segura (somente memória).
PASS lifecycle: rotação, rollback simulado, expiração, contas desativadas, uso único, logout por titular e revogação em troca de senha/desativação.
PASS HTTP local: login/responsável bloqueados na sexta tentativa, refresh na 31ª; IPs distintos não compartilham limite. Sem banco e sem envio externo.
PASS PTS: DTO real rejeita progresso/nota/campos inválidos; atualização e histórico na mesma transação; rollback simulado em ambas as etapas. Sem banco real.


```
