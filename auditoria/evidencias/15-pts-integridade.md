# Integridade PTS

18/11/2026, sandbox e persistência substituída em memória. Não é ensaio de transação em PostgreSQL real.

```sh
cd /root/conectar-audit-work/20261117 && node scripts/verify-clinical-integrity.cjs && cd apps/backend && node node_modules/@nestjs/cli/bin/nest.js build
```

Exit: 1

```text

AssertionError [ERR_ASSERTION]: Missing expected rejection.
    at async main (/root/conectar-audit-work/20261117/scripts/verify-clinical-integrity.cjs:47:5) {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: undefined,
  expected: [Function (anonymous)],
  operator: 'rejects'
}

```

## Reexecução após corrigir conversão implícita de nota

O primeiro teste detectou objeto convertido em string pelo class-transformer. A DTO passou a preservar o valor bruto para validar seu tipo.

Exit: 0

```text
PASS PTS: DTO real rejeita progresso/nota/campos inválidos; atualização e histórico na mesma transação; rollback simulado em ambas as etapas. Sem banco real.


```
