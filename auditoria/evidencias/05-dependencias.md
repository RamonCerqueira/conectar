# Evidência 05-dependencias

Comando somente leitura; execução em 17/11/2026.

```sh
cd /root/conectar && pnpm audit --prod --json
```

Exit code: 1

```text
{
  "error": {
    "code": "pnpm",
    "message": "Cannot read properties of undefined (reading 'integrity')"
  }
}


```
