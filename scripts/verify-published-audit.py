"""Confere trilha publicada usando apenas Ramon e um paciente sintético do manifesto."""
import datetime as dt
import json
import os
from pathlib import Path
import time
import urllib.request

if os.environ.get('AUTHORIZE_PRODUCTION_TESTS') != 'RAMON_PLAN_100':
    raise SystemExit('Autorização explícita necessária.')
base = 'https://api.institutoconectar.net.br/api'
token = None
started = dt.datetime.now(dt.timezone.utc) - dt.timedelta(seconds=1)


def request(method, route, body=None):
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = 'Bearer ' + token
    req = urllib.request.Request(base + route, headers=headers, method=method,
                                 data=None if body is None else json.dumps(body).encode())
    with urllib.request.urlopen(req, timeout=30) as res:
        return json.loads(res.read())


auth = request('POST', '/auth/login', {'email': 'ramon@gmail.com', 'password': os.environ['RAMON_PASSWORD']})
token = auth['accessToken']
uid = auth['usuario']['id']
fixture = json.loads(Path('auditoria/evidencias/27-reteste-seguranca-publicada.json').read_text(encoding='utf-8'))
patient = next(row['id'] for row in fixture['records'] if row['type'] == 'paciente')
record = request('GET', '/pacientes/' + patient)
assert record['nome'].startswith(fixture['tag'])
request('GET', '/prontuarios/paciente/' + patient)
logs = []
for attempt in range(20):
    logs = [row for row in request('GET', '/audit/usuario/' + uid)
            if dt.datetime.fromisoformat(row['criadoEm'].replace('Z', '+00:00')) >= started]
    if any(row['recurso'] == 'prontuarios' for row in logs):
        break
    time.sleep(0.1)
checks = {
    'login associado a Ramon': any(row['acao'] == 'LOGIN' and row['recurso'] == 'auth' for row in logs),
    'consulta de paciente registrada': any(row['acao'] == 'VIEW' and row['recurso'] == 'pacientes' for row in logs),
    'consulta clínica registrada': any(row['acao'] == 'VIEW' and row['recurso'] == 'prontuarios' for row in logs),
    'sem senha/token/conteúdo clínico na trilha': all(value not in json.dumps(logs) for value in
                                                    [os.environ['RAMON_PASSWORD'], token, record['nome']]),
}
result = {'checks': checks, 'passed': sum(checks.values()), 'failed': sum(not ok for ok in checks.values()),
          'scope': 'Ramon and own synthetic fixture only; HTTP requests, no messages/payments'}
Path('auditoria/evidencias/30-auditoria-publicada.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(result, ensure_ascii=False))
assert all(checks.values())
