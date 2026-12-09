# Evidência 07-testes-contratos

Comando somente leitura; execução em 17/11/2026.

```sh
cd /root/conectar && node scripts/verify-cadastro-contracts.cjs && node scripts/verify-portal-scope.cjs && node scripts/verify-communications-delivery.cjs
```

Exit code: 0

```text
PASS: 8 parentescos, DTO estrito, listas clínicas, CPF opcional, nome de profissional e data inválida
Portal: isolamento por criança, campos de resposta e acesso administrativo validados.
PASS provider acceptance, SMTP failure, rejected simulation, offline failure and one log per attempt (mock providers; no external messages).


```
