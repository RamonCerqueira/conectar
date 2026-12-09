#!/usr/bin/env bash
set -Eeuo pipefail
umask 077
cd "$(dirname "$0")/.."

test -f .env || { echo 'Configure .env antes da implantação.' >&2; exit 1; }
backup_dir="${DEPLOY_BACKUP_DIR:-/root/conectar-backups}/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$backup_dir"
cp .env ecosystem.config.js "$backup_dir/"
sudo -u postgres pg_dump -Fc conectar > "$backup_dir/conectar.dump"
git rev-parse HEAD > "$backup_dir/source-revision.txt"

# Não executar git pull automaticamente: conferir a revisão antes do deploy.
npm exec --yes --package=pnpm@9.14.4 -- pnpm install --frozen-lockfile
node scripts/sync-env.js
chmod 600 .env apps/*/.env
pnpm --filter backend run db:generate
pnpm --filter backend run db:migrate:prod
pnpm --filter backend build
pnpm --filter frontend build
pnpm --filter landingpage build
pnpm --filter portal-app build
node scripts/verify-cadastro-contracts.cjs
node scripts/verify-portal-scope.cjs
node scripts/verify-communications-delivery.cjs
nginx -t
pm2 startOrRestart ecosystem.config.js --update-env
pm2 startup systemd -u root --hp /root
pm2 save
systemctl reload nginx
for url in \
  https://institutoconectar.net.br \
  https://www.institutoconectar.net.br \
  https://app.institutoconectar.net.br/login \
  https://app.institutoconectar.net.br/portal \
  https://api.institutoconectar.net.br/api \
  https://api.institutoconectar.net.br/api/docs; do
  curl --fail --silent --show-error --location --max-time 30 --output /dev/null "$url"
  echo "OK $url"
done
echo "Backup: $backup_dir"
