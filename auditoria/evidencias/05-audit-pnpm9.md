# Auditoria de dependências pnpm 9

```sh
cd /root/conectar && npm exec --yes --package=pnpm@9.14.4 -- pnpm audit --prod --json
```

Exit: 1

```json
{
  "error": {
    "code": "pnpm",
    "message": "Cannot read properties of undefined (reading 'integrity')"
  }
}

```

npm notice
npm notice New major version of npm available! 10.8.2 -> 12.2.2
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.2
npm notice To update run: npm install -g npm@12.2.2
npm notice
