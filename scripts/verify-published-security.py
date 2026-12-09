"""Revalidação HTTPS da release aceita; somente contas/pacientes sintéticos próprios."""
import datetime as dt
import json
import os
from pathlib import Path
import secrets
import urllib.request
import urllib.error

if os.environ.get('AUTHORIZE_PRODUCTION_TESTS') != 'RAMON_PLAN_100':
    raise SystemExit('Revalidação exige autorização explícita.')
base = 'https://api.institutoconectar.net.br/api'
tag = 'TESTE-RELEASE-' + dt.datetime.now(dt.timezone.utc).strftime('%Y%m%d-%H%M%S')
report = {'tag': tag, 'checks': [], 'records': []}
users = []
admin = None


def api(method, path, token=None, body=None):
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = 'Bearer ' + token
    req = urllib.request.Request(base + path, method=method, headers=headers,
                                 data=None if body is None else json.dumps(body).encode())
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            code, data = res.status, res.read()
    except urllib.error.HTTPError as error:
        code, data = error.code, error.read()
    try:
        return code, json.loads(data)
    except ValueError:
        return code, {}


def check(label, passed, **extra):
    report['checks'].append({'test': label, 'passed': bool(passed), **extra})
    print(('PASS ' if passed else 'FAIL ') + label, flush=True)


def request(method, path, token=None, body=None, expected=200):
    code, row = api(method, path, token, body)
    check(method + ' ' + path, code == expected, http=code, expected=expected)
    if code != expected:
        raise RuntimeError('HTTP inesperado')
    return row


def login(email, password):
    result = request('POST', '/auth/login', body={'email': email, 'password': password})
    return result['accessToken'], result['usuario']


try:
    admin, administrator = login('ramon@gmail.com', os.environ['RAMON_PASSWORD'])
    check('Ramon mantém perfil administrativo', administrator['perfil'] == 'ADMINISTRADOR')
    receptionist_password = secrets.token_urlsafe(20)
    reception = request('POST', '/usuarios', admin, {'nome': tag + ' recepção',
                         'email': tag.lower() + '-recepcao@example.invalid',
                         'senha': receptionist_password, 'perfil': 'RECEPCAO'}, 201)
    users.append(reception['id'])
    receptionist, _ = login(reception['email'], receptionist_password)
    clinicians = []
    types = ['PSICOLOGO', 'FONOAUDIOLOGO', 'PSICOPEDAGOGO', 'NEUROPSICÓLOGO', 'TERAPEUTA_OCUPACIONAL', 'PEDAGOGO', 'MEDICO']
    for index, kind in enumerate(types):
        password = secrets.token_urlsafe(20)
        email = tag.lower() + '-clinico' + str(index) + '@example.invalid'
        professional = request('POST', '/profissionais', admin,
                               {'nome': tag + ' ' + kind, 'email': email, 'senha': password, 'tipo': kind}, 201)
        users.append(professional['usuarioId'])
        account = request('GET', '/usuarios/' + professional['usuarioId'], admin)
        check('Perfil correto para ' + kind, account['perfil'] == kind)
        report['records'].append({'type': kind, 'id': professional['id'], 'usuarioId': professional['usuarioId']})
        if index < 2:
            token, account = login(email, password)
            check('Senha individual autentica ' + kind, account['perfil'] == kind)
            clinicians.append({'id': professional['id'], 'token': token})
    request('POST', '/profissionais', admin, {'nome': tag + ' sem senha',
            'email': tag.lower() + '-sem-senha@example.invalid', 'tipo': 'PSICOLOGO'}, 400)
    request('POST', '/profissionais', admin, {'nome': tag + ' médico pendente',
            'email': tag.lower() + '-medico@example.invalid', 'tipo': 'OUTRO', 'senha': secrets.token_urlsafe(20)}, 400)
    patients = []
    for index in range(2):
        patient = request('POST', '/pacientes', receptionist, {'nome': tag + ' paciente ' + str(index),
                          'dataNascimento': '2018-01-01', 'modeloCobranca': 'MENSAL',
                          'observacoes': 'SINTETICO, SEM VALIDADE CLINICA',
                          'responsaveis': [{'nome': tag + ' família', 'grauParent': 'MAE',
                                           'email': tag.lower() + '-familia' + str(index) + '@example.invalid'}]}, 201)
        patients.append(patient)
        report['records'].append({'type': 'paciente', 'id': patient['id']})
    a, b = clinicians
    request('GET', '/pacientes/' + patients[0]['id'], a['token'], expected=403)
    request('GET', '/prontuarios/paciente/' + patients[0]['id'], receptionist, expected=403)
    appointments = []
    for index, (patient, actor) in enumerate([(patients[0], a), (patients[1], a), (patients[1], b)]):
        start = dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=5-index)
        appointment = request('POST', '/agenda', receptionist, {'pacienteId': patient['id'],
                              'profissionalId': actor['id'], 'data': start.isoformat(),
                              'dataFim': (start + dt.timedelta(minutes=30)).isoformat(), 'observacoes': tag}, 201)
        appointments.append(appointment)
        report['records'].append({'type': 'agendamento', 'id': appointment['id']})
    request('GET', '/pacientes/' + patients[0]['id'], a['token'])
    request('GET', '/pacientes/' + patients[0]['id'], b['token'], expected=403)
    for actor in [a, b]:
        request('GET', '/pacientes/' + patients[1]['id'], actor['token'])
    note = request('POST', '/prontuarios', a['token'], {'pacienteId': patients[1]['id'],
                   'agendamentoId': appointments[1]['id'], 'observacoes': tag + ' autoria protegida'}, 201)
    request('GET', '/prontuarios/' + note['id'], receptionist, expected=403)
    request('GET', '/prontuarios/' + note['id'], b['token'])
    request('PUT', '/prontuarios/' + note['id'], b['token'], {'observacoes': 'não deve persistir'}, 403)
    unchanged = request('GET', '/prontuarios/' + note['id'], a['token'])
    check('Tentativa alheia não altera conteúdo', unchanged['observacoes'] == tag + ' autoria protegida')
    request('PUT', '/prontuarios/' + note['id'], a['token'], {'observacoes': tag + ' atualização legítima'})
    request('PUT', '/profissionais/' + a['id'], receptionist, {'cor': '#111111'}, 403)
    request('PUT', '/profissionais/' + a['id'], admin, {'usuario': {'update': {'perfil': 'DIRETOR'}}}, 400)
    request('GET', '/audit', receptionist, expected=403)
    request('POST', '/audit', admin, {'acao': 'FAKE'}, 404)
    for actor in [a, b]:
        listed = request('GET', '/pacientes?limit=100', actor['token'])
        expected_ids = [p['id'] for p in patients] if actor is a else [patients[1]['id']]
        check('Listagem respeita vínculo e total', sorted(p['id'] for p in listed['data']) == sorted(expected_ids)
              and listed['meta']['total'] == len(expected_ids))
    family = patients[0]['responsaveis'][0]
    edited = request('PUT', '/pacientes/' + patients[0]['id'], admin,
                     {'responsaveis': [{'id': family['id'], 'nome': tag + ' responsável corrigido', 'grauParent': 'MAE'}],
                      'diagnosticos': [{'descricao': tag + ' diagnóstico sintético'}]})
    persisted = request('GET', '/pacientes/' + patients[0]['id'], admin)
    check('Responsável persiste com mesmo ID', persisted['responsaveis'][0]['id'] == family['id'] and
          persisted['responsaveis'][0]['nome'] == tag + ' responsável corrigido')
    check('Diagnóstico persiste após recarregar', len(persisted['diagnosticos']) == 1)
    for patient in patients:
        charges = request('GET', '/pacientes/' + patient['id'] + '/financeiro', admin)
        check('Sem cobrança de teste', charges == [])
except Exception as error:
    report['fatal'] = type(error).__name__
    print('ERROR ' + type(error).__name__, flush=True)
finally:
    if admin:
        for uid in users:
            try:
                code, _ = api('DELETE', '/usuarios/' + uid, admin)
                check('Inativar conta sintética ' + uid, code == 204, http=code)
            except Exception:
                check('Inativar conta sintética ' + uid, False)
    report['summary'] = {'passed': sum(row['passed'] for row in report['checks']),
                         'failed': sum(not row['passed'] for row in report['checks'])}
    Path('auditoria/evidencias/27-reteste-seguranca-publicada.json').write_text(
        json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(report['summary']), flush=True)
