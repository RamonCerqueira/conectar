# Evidência 07-lint-backend

Comando somente leitura; execução em 17/11/2026.

```sh
cd /root/conectar && CI=1 pnpm --filter backend exec eslint src
```

Exit code: 1

```text
undefined
/root/conectar/apps/backend:
 ERR_PNPM_RECURSIVE_EXEC_FIRST_FAIL  Command failed with exit code 2: eslint src


Oops! Something went wrong! :(

ESLint: 9.39.4

ESLint couldn't find an eslint.config.(js|mjs|cjs) file.

From ESLint v9.0.0, the default configuration file is now eslint.config.js.
If you are using a .eslintrc.* file, please follow the migration guide
to update your configuration file to the new format:

https://eslint.org/docs/latest/use/configure/migration-guide

If you still have problems after following the migration guide, please stop by
https://eslint.org/chat/help to chat with the team.


```
