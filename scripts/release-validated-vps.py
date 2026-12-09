"""Publicação manual do lote validado. Credencial SSH somente por ambiente.

Sem instalação de dependências ou migração. Backup completo e rollback dos quatro
diretórios de código/build; não restaura banco por cima de gravações de usuários.
"""
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import shlex
import subprocess
import paramiko

if os.environ.get('AUTHORIZE_RELEASE') != 'RAMON_PLAN_100':
    raise SystemExit('Requer autorização explícita da release validada.')
root = Path(__file__).resolve().parents[1]
for name in ['28-auditoria-automatica.md', '25-build-release.md']:
    content = (root / 'auditoria/evidencias' / name).read_text(encoding='utf-8')
    if 'Exit: 0' not in content:
        raise SystemExit('Build/regressão sem sucesso: ' + name)
stamp = dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
backup = '/root/conectar-backups/release-' + stamp
sandbox = '/root/conectar-audit-work/20261117'
changed = subprocess.check_output(['git', 'diff', '--name-only'], cwd=root, text=True).splitlines()
new = subprocess.check_output(['git', 'ls-files', '--others', '--exclude-standard'], cwd=root, text=True).splitlines()
files = sorted({name for name in changed + new if name.startswith(('apps/backend/src/', 'apps/frontend/src/'))})
manifest = {name: hashlib.sha256((root / name).read_bytes()).hexdigest() for name in files}
c = paramiko.SSHClient()
c.load_system_host_keys()
c.set_missing_host_key_policy(paramiko.AutoAddPolicy())
c.connect('162.35.124.221', username='root', password=os.environ['VPS_SSH_PASSWORD'], timeout=20)


def run(command, timeout=600):
    _, stdout, stderr = c.exec_command(command, timeout=timeout)
    text = stdout.read().decode(errors='replace') + stderr.read().decode(errors='replace')
    code = stdout.channel.recv_exit_status()
    if code:
        raise RuntimeError('Comando remoto falhou (exit ' + str(code) + '): ' + text[-1800:])
    return text


try:
    sftp = c.open_sftp()
    # Confirma que os artefatos compilados correspondem aos fontes locais desta release.
    for name, expected in manifest.items():
        with sftp.open(sandbox + '/' + name, 'rb') as remote:
            actual = hashlib.sha256(remote.read()).hexdigest()
        if actual != expected:
            raise RuntimeError('Fonte diverge do sandbox compilado: ' + name)
    print('Fontes conferidos com os builds validados: ' + str(len(files)), flush=True)
    command = '''set -Eeuo pipefail
umask 077
backup=BACKUP
mkdir -p "$backup"
sudo -u postgres pg_dump -Fc conectar > "$backup/conectar.dump"
pg_restore --list "$backup/conectar.dump" > "$backup/database-contents.txt"
tar -czf "$backup/project.tgz" --exclude=node_modules --exclude=.git --exclude='*/.next/cache' -C /root/conectar .
cp /etc/nginx/nginx.conf "$backup/nginx.conf"
cp -a /etc/nginx/sites-available "$backup/"
cp -a /etc/nginx/sites-enabled "$backup/"
pm2 jlist > "$backup/pm2-before.json"
sha256sum "$backup/conectar.dump" "$backup/project.tgz" > "$backup/SHA256SUMS"
printf 'Backup de banco, projeto/anexos e configuração criado.\n'
'''.replace('BACKUP', shlex.quote(backup))
    print(run(command), flush=True)
    with sftp.open(backup + '/release-source-manifest.json', 'w') as output:
        output.write(json.dumps(manifest, indent=2))
    # Só estes quatro alvos, conhecidos e cobertos pelo backup, são substituídos.
    command = '''set -Eeuo pipefail
backup=BACKUP
sandbox=SANDBOX
rollback() {
  mkdir -p "$backup/restore"
  tar -xzf "$backup/project.tgz" -C "$backup/restore" ./apps/backend/src ./apps/backend/dist ./apps/frontend/src ./apps/frontend/.next
  for item in apps/backend/src apps/backend/dist apps/frontend/src apps/frontend/.next; do
    rsync -a --delete "$backup/restore/$item/" "/root/conectar/$item/"
  done
  pm2 restart conectar-backend conectar-frontend > "$backup/rollback-pm2.log" 2>&1
  printf 'Rollback de código/build executado. Banco e anexos atuais preservados.\n'
}
trap 'rollback' ERR
pm2 stop conectar-backend conectar-frontend > "$backup/stop.log" 2>&1
for item in apps/backend/src apps/backend/dist apps/frontend/src apps/frontend/.next; do
  rsync -a --delete --exclude='cache/' "$sandbox/$item/" "/root/conectar/$item/"
done
pm2 restart conectar-backend conectar-frontend > "$backup/start.log" 2>&1
healthy=0
for attempt in $(seq 1 30); do
  if curl --fail --silent --max-time 2 http://127.0.0.1:5101/api > /dev/null && curl --fail --silent --max-time 2 http://127.0.0.1:5202/login > /dev/null; then healthy=1; break; fi
  sleep 1
done
test "$healthy" = 1
for url in https://app.institutoconectar.net.br/login https://app.institutoconectar.net.br/portal https://api.institutoconectar.net.br/api https://api.institutoconectar.net.br/api/docs; do
  curl --fail --silent --show-error --max-time 20 "$url" > /dev/null
done
pm2 save > "$backup/pm2-save.log" 2>&1
trap - ERR
printf 'Release publicada; healthchecks locais e HTTPS aprovados.\n'
'''.replace('BACKUP', shlex.quote(backup)).replace('SANDBOX', shlex.quote(sandbox))
    print(run(command), flush=True)
    result = {'date': stamp, 'backup': backup, 'changedSourceFiles': len(files),
              'healthchecks': 'passed', 'sourceManifest': manifest,
              'scope': 'backend/frontend sources and builds; no migration/dependency installation',
              'businessRetest': 'pending'}
    (root / 'auditoria/evidencias/26-release-producao.json').write_text(json.dumps(result, indent=2), encoding='utf-8')
    (root / ('auditoria/evidencias/26-release-producao-' + stamp + '.json')).write_text(json.dumps(result, indent=2), encoding='utf-8')
    print('BACKUP ' + backup, flush=True)
finally:
    c.close()
