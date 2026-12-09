# Regressão de autenticação e sessão

18/11/2026, sandbox separado. Unidades com persistência em memória e teste HTTP local com AuthService falso; sem dados/credenciais/mensagens de produção.

```sh
cd /root/conectar-audit-work/20261117 && node scripts/verify-auth-lifecycle.cjs
```

Exit 0

```text
PASS lifecycle: rotação, rollback simulado, expiração, contas desativadas, uso único, logout por titular e revogação em troca de senha/desativação.
PASS HTTP local: login/responsável bloqueados na sexta tentativa, refresh na 31ª; IPs distintos não compartilham limite. Sem banco e sem envio externo.


```
