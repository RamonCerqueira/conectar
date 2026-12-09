"""Complemento autorizado da evidência 22, somente fixtures identificadas no manifesto."""
import datetime as dt
import json
import os
from pathlib import Path
import urllib.request
import urllib.error
import urllib.parse

if os.environ.get('AUTHORIZE_PRODUCTION_TESTS') != 'RAMON_REQUEST_20261208':
    raise SystemExit('Autorização explícita necessária para fixtures de produção.')
source = json.loads(Path('auditoria/evidencias/22-fluxo-atendimento-producao.json').read_text(encoding='utf-8'))
run = source['run']
assert run.startswith('TESTE-FLUXO-20261208-')
records = source['records']
evidence = {'run': run, 'checks': [], 'records': []}
token = None
base = source['base']


def call(method, route, body=None, raw=False, content_type='application/json'):
    headers = {'Content-Type': content_type}
    if token:
        headers['Authorization'] = 'Bearer ' + token
    payload = body if isinstance(body, bytes) else None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(base + route, method=method, data=payload, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            code, data = res.status, res.read()
    except urllib.error.HTTPError as err:
        code, data = err.code, err.read()
    if raw:
        return code, data
    try:
        return code, json.loads(data)
    except ValueError:
        return code, {}


def check(label, passed, **extra):
    evidence['checks'].append({'test': label, 'passed': bool(passed), **extra})
    print(('PASS ' if passed else 'FAIL ') + label, flush=True)


def row(kind):
    return next(r for r in records if r['kind'] == kind)


try:
    code, auth = call('POST', '/auth/login', {'email': 'ramon@gmail.com', 'password': os.environ['RAMON_PASSWORD']})
    token = auth.get('accessToken')
    assert code == 200 and token
    patient = row('paciente 1')['id']
    code, original = call('GET', '/pacientes/' + patient)
    assert original.get('nome', '').startswith(run)
    guardian = original['responsaveis'][0]
    updated_guardian = {key: guardian[key] for key in ['nome', 'grauParent', 'email', 'isPrincipal'] if key in guardian}
    updated_guardian['nome'] = run + ' responsavel corrigido'
    code, updated = call('PUT', '/pacientes/' + patient, {'responsaveis': [updated_guardian]})
    code2, saved = call('GET', '/pacientes/' + patient)
    check('Atualização de responsável realmente persiste', code == 200 and code2 == 200 and
          any(g['nome'] == updated_guardian['nome'] for g in saved.get('responsaveis', [])), http=code)
    # Cadastro válido corrige o payload inválido usado para verificar validação na primeira rodada.
    code, school = call('POST', '/escolar/contatos', {'pacienteId': patient, 'escola': run + ' escola',
                       'professor': run + ' professor', 'email': run.lower() + '-escola@example.invalid'})
    check('Contato escolar com payload válido', code == 201, http=code)
    if code == 201:
        evidence['records'].append({'kind': 'contato escolar válido', 'id': school['id']})
        code, meeting = call('POST', '/escolar/reunioes', {'contatoId': school['id'],
                             'data': dt.datetime.now(dt.timezone.utc).isoformat(), 'objetivo': run + ' simulação',
                             'resumo': 'SEM VALIDADE CLINICA', 'participantes': [run + ' responsável sintético']})
        check('Reunião escolar com payload válido', code == 201, http=code)
        if code == 201:
            evidence['records'].append({'kind': 'reunião escolar', 'id': meeting['id']})
    code, material = call('POST', '/materiais', {'nome': run + ' material', 'categoria': 'material_pedagogico',
                          'quantidade': 1, 'descricao': 'SINTETICO, NAO EXISTE FISICAMENTE'})
    check('Cadastro de material', code == 201, http=code)
    if code == 201:
        evidence['records'].append({'kind': 'material', 'id': material['id']})
    boundary = 'AuditSyntheticFixtureBoundary'
    content = (run + '\nDOCUMENTO DE TESTE SEM VALIDADE\n').encode()
    parts = []
    for name, value in [('pacienteId', patient), ('nome', run + ' arquivo sintético'), ('tipo', 'DOCUMENTO')]:
        parts.append(('--' + boundary + '\r\nContent-Disposition: form-data; name="' + name + '"\r\n\r\n' + value + '\r\n').encode())
    parts.extend([('--' + boundary + '\r\nContent-Disposition: form-data; name="file"; filename="teste-fluxo.txt"\r\nContent-Type: text/plain\r\n\r\n').encode(), content,
                  ('\r\n--' + boundary + '--\r\n').encode()])
    code, upload = call('POST', '/arquivos/upload', b''.join(parts), content_type='multipart/form-data; boundary=' + boundary)
    check('Upload físico sintético', code == 201, http=code)
    if code == 201:
        evidence['records'].append({'kind': 'arquivo', 'id': upload['id'], 'caminho': upload['caminho']})
        path = '/arquivos/download?path=' + urllib.parse.quote(upload['caminho'], safe='')
        code, downloaded = call('GET', path, raw=True)
        check('Download retorna os mesmos bytes enviados', code == 200 and downloaded == content, http=code)
    code, contract = call('POST', '/contratos', {'pacienteId': patient, 'tipo': 'outro',
                          'titulo': run + ' contrato SEM VALIDADE', 'caminho': upload.get('caminho', '') if isinstance(upload, dict) else '',
                          'valorMensal': 0, 'qtdParcelas': 1})
    check('Contrato sintético sem assinatura e sem cobrança', code == 201, http=code)
    if code == 201:
        evidence['records'].append({'kind': 'contrato sem validade', 'id': contract['id']})
    # Testes de intervalo/transição em agendamento adicional próprio; cancelar ao final.
    begin = dt.datetime.now(dt.timezone.utc) + dt.timedelta(days=7)
    code, invalid = call('POST', '/agenda', {'pacienteId': row('paciente 3')['id'],
                         'profissionalId': row('psicologo')['id'], 'data': begin.isoformat(),
                         'dataFim': (begin - dt.timedelta(minutes=30)).isoformat(), 'observacoes': run + ' teste de validação'})
    check('Intervalo invertido é rejeitado com erro de validação', code == 400, http=code)
    if code == 201:
        evidence['records'].append({'kind': 'intervalo invertido CANCELADO', 'id': invalid['id']})
        call('PATCH', '/agenda/' + invalid['id'] + '/status', {'status': 'CANCELADO'})
        code, _ = call('PATCH', '/agenda/' + invalid['id'] + '/status', {'status': 'EM_ATENDIMENTO'})
        check('Consulta cancelada não inicia atendimento diretamente', code in (400, 409), http=code)
        call('PATCH', '/agenda/' + invalid['id'] + '/status', {'status': 'CANCELADO'})
    # Não expor nem registrar respostas de pacientes reais.
    for patient_row in [r for r in records if r['kind'].startswith('paciente ')]:
        code, charges = call('GET', '/pacientes/' + patient_row['id'] + '/financeiro')
        check('Fixture sem cobrança: ' + patient_row['kind'], code == 200 and charges == [], http=code)
except Exception as err:
    evidence['fatal'] = type(err).__name__
    print('ERROR ' + type(err).__name__, flush=True)
finally:
    evidence['summary'] = {'passed': sum(c['passed'] for c in evidence['checks']),
                           'failed': sum(not c['passed'] for c in evidence['checks'])}
    Path('auditoria/evidencias/23-fluxo-complementar-producao.json').write_text(
        json.dumps(evidence, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(evidence['summary']), flush=True)
