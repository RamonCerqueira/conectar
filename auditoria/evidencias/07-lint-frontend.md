# Evidência 07-lint-frontend

Comando somente leitura; execução em 17/11/2026.

```sh
cd /root/conectar && CI=1 pnpm --filter frontend lint
```

Exit code: 1

```text

> frontend@0.1.0 lint /root/conectar/apps/frontend
> next lint

? How would you like to configure ESLint? https://nextjs.org/docs/app/api-reference/config/eslint
[?25l❯  Strict (recommended)
   Base
   Cancel/root/conectar/apps/frontend:
 ERR_PNPM_RECURSIVE_RUN_FIRST_FAIL  frontend@0.1.0 lint: `next lint`
Exit status 1

`next lint` is deprecated and will be removed in Next.js 16.
For new projects, use create-next-app to choose your preferred linter.
For existing projects, migrate to the ESLint CLI:
npx @next/codemod@canary next-lint-to-eslint-cli .

 ⚠ If you set up ESLint yourself, we recommend adding the Next.js ESLint plugin. See https://nextjs.org/docs/app/api-reference/config/eslint#migrating-existing-config

```
