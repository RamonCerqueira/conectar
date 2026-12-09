"""Validação autorizada por Ramon. Cria apenas registros marcados TESTE-FLUXO.

Não envia mensagens, não registra pagamentos e não utiliza dados reais de pacientes.
Credenciais são recebidas por ambiente e não entram no relatório.
"""
import datetime as dt
import json
import os
from pathlib import Path
import secrets
import urllib.error
import urllib.request

BASE = 'https://api.institutoconectar.net.br/api'
RUN = 'TESTE-FLUXO-' + dt.datetime.now(dt.timezone.utc).strftime('%Y%m%d-%H%M%S')
evidence = {'run': RUN, 'base': BASE, 'checks': [], 'records': [], 'findings': []}
actors = {}
admin = None

if os.environ.get('AUTHORIZE_PRODUCTION_TESTS') != 'RAMON_REQUEST_20261208':
    raise SystemExit('Execução manual exige autorização explícita: AUTHORIZE_PRODUCTION_TESTS.')


def check(label, ok, **extra):
    evidence['checks'].append({'test': label, 'passed': bool(ok), **extra})
    print(('PASS ' if ok else 'FAIL ') + label, flush=True)


def api(method, route, token=None, body=None):
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = 'Bearer ' + token
    req = urllib.request.Request(BASE + route, data=None if body is None else json.dumps(body).encode(),
                                 headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=40) as res:
            status, raw = res.status, res.read()
    except urllib.error.HTTPError as err:
        status, raw = err.code, err.read()
    try:
        value = json.loads(raw)
    except (ValueError, UnicodeDecodeError):
        value = {'nonJson': True, 'size': len(raw)}
    return status, value


def create(kind, route, body, token=None):
    status, row = api('POST', route, token or admin, body)
    check('Cadastrar ' + kind, status == 201, http=status)
    if status != 201 or not isinstance(row, dict) or not row.get('id'):
        return None
    evidence['records'].append({'kind': kind, 'id': row['id'], 'name': body.get('nome', body.get('titulo'))})
    return row


def login(email, password):
    status, result = api('POST', '/auth/login', body={'email': email, 'password': password})
    return status, result.get('accessToken'), result.get('usuario', {})


def actor(key, role, professional=False):
    password = secrets.token_urlsafe(20)
    email = RUN.lower() + '-' + key + '@example.invalid'
    row = create(key, '/profissionais' if professional else '/usuarios',
                 {'nome': RUN + ' ' + key, 'email': email, 'senha': password,
                  **({'tipo': role, 'especialidades': [], 'salarioBase': 0} if professional else {'perfil': role})})
    if not row:
        return None
    uid = row.get('usuarioId', row['id'])
    status, token, user = login(email, password)
    check('Login com senha informada: ' + key, status == 200 and bool(token), http=status)
    if not token:
        evidence['findings'].append({'id': 'LOGIN-PROF', 'detail': 'Senha enviada no cadastro não permite login: ' + key})
        status, _ = api('PUT', '/usuarios/' + uid + '/senha', admin, {'novaSenha': password})
        check('Definir senha exclusivamente da conta sintética: ' + key, status == 200, http=status)
        status, token, user = login(email, password)
        check('Login após definição explícita: ' + key, status == 200, http=status)
    if not token:
        return None
    check('Perfil correspondente: ' + key, user.get('perfil') == role,
          expected=role, actual=user.get('perfil'))
    result = {'id': uid, 'professionalId': row['id'] if professional else None,
              'token': token, 'role': user.get('perfil')}
    actors[key] = result
    return result


def status_change(appointment, status, token, label):
    code, row = api('PATCH', '/agenda/' + appointment['id'] + '/status', token, {'status': status})
    check(label, code == 200 and row.get('status') == status, http=code)
    return code, row


def main():
    global admin
    status, admin, user = login('ramon@gmail.com', os.environ['RAMON_PASSWORD'])
    check('Login real do administrador Ramon', status == 200 and user.get('perfil') == 'ADMINISTRADOR', http=status)
    if not admin:
        return
    reception = actor('recepcao', 'RECEPCAO')
    actor('financeiro', 'FINANCEIRO')
    actor('coordenacao', 'COORDENADOR')
    types = [('psicologo', 'PSICOLOGO'), ('fono', 'FONOAUDIOLOGO'),
             ('psicopedagogo', 'PSICOPEDAGOGO'), ('neuro', 'NEUROPSICÓLOGO'),
             ('to', 'TERAPEUTA_OCUPACIONAL'), ('pedagogo', 'PEDAGOGO'), ('medico', 'MEDICO')]
    for key, role in types:
        actor(key, role, True)
    clinician, colleague = actors.get('psicologo'), actors.get('fono')
    if not (reception and clinician and colleague):
        return
    room = create('sala', '/salas', {'nome': RUN + ' sala exclusiva', 'cor': '#7c3aed'})
    patients = []
    for index in range(1, 4):
        patient = create('paciente ' + str(index), '/pacientes', {
            'nome': RUN + ' paciente ' + str(index), 'dataNascimento': '2018-01-10',
            'observacoes': 'DADOS SINTETICOS. TESTE AUTORIZADO. SEM VALIDADE CLINICA.',
            'modeloCobranca': 'MENSAL', 'valorConsulta': 0,
            'responsaveis': [{'nome': RUN + ' responsavel ' + str(index), 'grauParent': 'MAE',
                             'isPrincipal': True, 'email': RUN.lower() + '-familia' + str(index) + '@example.invalid'}],
            'diagnosticos': [{'descricao': 'Registro sintético de teste; não é diagnóstico clínico'}]}, reception['token'])
        if patient:
            patients.append(patient)
    if not patients or not room:
        return
    first = patients[0]
    code, _ = api('GET', '/pacientes/' + first['id'], clinician['token'])
    check('Profissional sem vínculo não acessa paciente recém-criado', code == 403, http=code)
    code, _ = api('GET', '/prontuarios/paciente/' + first['id'], reception['token'])
    check('Recepção não consulta conteúdo clínico', code == 403, http=code)
    starts = dt.datetime.now(dt.timezone.utc).replace(second=0, microsecond=0) - dt.timedelta(hours=3)
    appointments = []
    for index, patient in enumerate(patients):
        begin = starts + dt.timedelta(hours=index)
        appt = create('agendamento ' + str(index + 1), '/agenda', {
            'pacienteId': patient['id'], 'profissionalId': clinician['professionalId'], 'salaId': room['id'],
            'data': begin.isoformat(), 'dataFim': (begin + dt.timedelta(minutes=45)).isoformat(),
            'observacoes': RUN + ' simulação sem mensagens/cobranças'}, reception['token'])
        if appt:
            appointments.append((patient, appt))
    model = create('modelo documento sintético', '/laudos/modelos', {
        'nome': RUN + ' declaração TESTE SEM VALIDADE', 'tipo': 'DECLARACAO',
        'conteudo': 'DOCUMENTO SINTETICO DE TESTE, SEM VALIDADE. {{nome}} compareceu à simulação.'})
    assessment_type = create('tipo avaliação configurável', '/avaliacoes/tipos', {
        'nome': RUN + ' avaliação técnica sintética', 'campos': [{'id': 'campo_teste', 'label': 'Teste', 'tipo': 'texto'}]})
    for index, (patient, appt) in enumerate(appointments):
        prefix = 'Atendimento ' + str(index + 1) + ': '
        status_change(appt, 'CONFIRMADO', reception['token'], prefix + 'recepção confirma')
        status_change(appt, 'PRESENTE', reception['token'], prefix + 'recepção registra chegada')
        code, row = api('GET', '/salas/' + room['id'], admin)
        check(prefix + 'sala disponível antes de iniciar', code == 200 and row.get('status') == 'DISPONIVEL')
        code, _ = api('POST', '/agenda/' + appt['id'] + '/chamar', clinician['token'], {})
        check(prefix + 'chamada explícita do paciente disponível', code in (200, 201), http=code)
        status_change(appt, 'EM_ATENDIMENTO', clinician['token'], prefix + 'profissional inicia')
        code, row = api('GET', '/salas/' + room['id'], admin)
        check(prefix + 'sala ocupada durante atendimento', code == 200 and row.get('status') == 'OCUPADA')
        code, _ = api('GET', '/pacientes/' + patient['id'], clinician['token'])
        check(prefix + 'profissional vinculado acessa ficha', code == 200, http=code)
        code, _ = api('GET', '/pacientes/' + patient['id'], colleague['token'])
        check(prefix + 'profissional não vinculado bloqueado', code == 403, http=code)
        note = create(prefix + 'evolução', '/prontuarios', {
            'pacienteId': patient['id'], 'agendamentoId': appt['id'],
            'queixaPrincipal': 'TESTE SINTETICO SEM VALIDADE CLINICA', 'objetivosSessao': 'Validar persistência',
            'atividadesRealizadas': 'Simulação autorizada de atendimento', 'resultados': 'Dados artificiais',
            'comportamento': 'Não observado: paciente fictício', 'orientacoesPais': 'Documento de teste',
            'proximaMeta': 'Validar próximo atendimento', 'observacoes': RUN}, clinician['token'])
        if note:
            code, saved = api('GET', '/prontuarios/' + note['id'], clinician['token'])
            check(prefix + 'evolução persistida com paciente e autor corretos', code == 200 and
                  saved.get('pacienteId') == patient['id'] and saved.get('profissionalId') == clinician['professionalId'])
            code, _ = api('PUT', '/prontuarios/' + note['id'], colleague['token'], {'observacoes': RUN + ' alteração indevida sintética'})
            check(prefix + 'colega não altera evolução de outro autor', code == 403, http=code)
        if index == 0 and assessment_type:
            create('avaliação', '/avaliacoes', {'pacienteId': patient['id'], 'tipoId': assessment_type['id'],
                   'respostas': {'campo_teste': 'valor sintético'}, 'conclusao': 'Sem validade clínica'}, clinician['token'])
            plan = create('plano terapêutico', '/plano-terapeutico', {'pacienteId': patient['id'], 'titulo': RUN + ' plano sintético'}, clinician['token'])
            if plan:
                goal = create('meta terapêutica', '/plano-terapeutico/' + plan['id'] + '/metas', {'objetivo': RUN + ' validar meta'}, clinician['token'])
                if goal:
                    code, updated = api('PATCH', '/plano-terapeutico/metas/' + goal['id'] + '/progresso', clinician['token'], {'progresso': 50, 'nota': RUN})
                    check('Persistir progresso da meta', code == 200 and updated.get('progresso') == 50, http=code)
            create('exercício domiciliar', '/exercicios', {'pacienteId': patient['id'], 'titulo': RUN + ' orientação',
                   'tipo': 'orientacao', 'descricao': 'Apenas teste técnico'}, clinician['token'])
            create('contato escolar', '/escolar/contatos', {'pacienteId': patient['id'], 'nome': RUN + ' escola sintética',
                   'cargo': 'TESTE', 'email': RUN.lower() + '-escola@example.invalid'}, clinician['token'])
        if model:
            document = create(prefix + 'declaração', '/laudos', {'pacienteId': patient['id'], 'modeloId': model['id'],
                              'conteudo': RUN + ' DECLARACAO SINTETICA SEM VALIDADE CLINICA', 'publicado': False}, clinician['token'])
            if document:
                check(prefix + 'documento físico PDF emitido', bool(document.get('caminhoPdf')))
                code, _ = api('GET', '/laudos/' + document['id'] + '/pdf', clinician['token'])
                check(prefix + 'download de PDF disponível', code == 200, http=code)
        code, _ = api('GET', '/atestados', clinician['token'])
        check(prefix + 'módulo de atestados disponível', code == 200, http=code)
        status_change(appt, 'FINALIZADO', clinician['token'], prefix + 'encerramento explícito')
        # Compatibilidade atual: PRESENTE libera a sala, mas não distingue conclusão de chegada.
        status_change(appt, 'PRESENTE', clinician['token'], prefix + 'liberação via status legado')
        code, row = api('GET', '/salas/' + room['id'], admin)
        check(prefix + 'sala liberada para próximo paciente', code == 200 and row.get('status') == 'DISPONIVEL')
    # Paciente com dois profissionais, sem substituir o primeiro.
    if len(patients) > 1:
        begin = starts + dt.timedelta(hours=5)
        shared = create('vínculo do segundo profissional', '/agenda', {'pacienteId': first['id'],
                        'profissionalId': colleague['professionalId'], 'data': begin.isoformat(),
                        'dataFim': (begin + dt.timedelta(minutes=45)).isoformat()}, reception['token'])
        if shared:
            for key in ['psicologo', 'fono']:
                code, _ = api('GET', '/prontuarios/paciente/' + first['id'], actors[key]['token'])
                check('Paciente compartilhado mantém acesso de ' + key, code == 200, http=code)
    code, logs = api('GET', '/audit', admin)
    ids = {a['id'] for a in actors.values()}
    check('Trilha automática das ações dos usuários sintéticos', code == 200 and isinstance(logs, list) and
          any(item.get('usuarioId') in ids for item in logs), http=code)


try:
    main()
except Exception as err:
    evidence['fatal'] = type(err).__name__  # Não registrar tokens/credenciais em exceções.
    print('ERROR ' + type(err).__name__, flush=True)
finally:
    if admin:
        for key, who in actors.items():
            code, _ = api('DELETE', '/usuarios/' + who['id'], admin)
            check('Inativar acesso sintético ao final: ' + key, code in (200, 204), http=code)
    evidence['summary'] = {'passed': sum(c['passed'] for c in evidence['checks']),
                           'failed': sum(not c['passed'] for c in evidence['checks'])}
    destination = Path('auditoria/evidencias/22-fluxo-atendimento-producao.json')
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(evidence, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(evidence['summary']), flush=True)
