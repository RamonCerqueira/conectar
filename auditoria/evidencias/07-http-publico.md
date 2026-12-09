# HTTP público somente leitura

GET/OPTIONS sem credenciais ou envio de formulário; não prova funcionamento autenticado nem E2E. Tempos incluem rede local, sem teste de carga.

```json
[
  {
    "test_id": "HTTP-01",
    "url": "https://institutoconectar.net.br",
    "expected": 200,
    "actual": 200,
    "final_url": "https://institutoconectar.net.br",
    "elapsed_ms": 903,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-02",
    "url": "https://www.institutoconectar.net.br",
    "expected": 200,
    "actual": 200,
    "final_url": "https://institutoconectar.net.br/",
    "elapsed_ms": 957,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-03",
    "url": "https://app.institutoconectar.net.br/login",
    "expected": 200,
    "actual": 200,
    "final_url": "https://app.institutoconectar.net.br/login",
    "elapsed_ms": 544,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-04",
    "url": "https://app.institutoconectar.net.br/portal",
    "expected": 200,
    "actual": 200,
    "final_url": "https://app.institutoconectar.net.br/portal",
    "elapsed_ms": 449,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-05",
    "url": "https://app.institutoconectar.net.br/portal/login",
    "expected": 200,
    "actual": 200,
    "final_url": "https://app.institutoconectar.net.br/portal/login",
    "elapsed_ms": 475,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-06",
    "url": "https://api.institutoconectar.net.br/api",
    "expected": 200,
    "actual": 200,
    "final_url": "https://api.institutoconectar.net.br/api",
    "elapsed_ms": 464,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-07",
    "url": "https://api.institutoconectar.net.br/api/docs",
    "expected": 200,
    "actual": 200,
    "final_url": "https://api.institutoconectar.net.br/api/docs",
    "elapsed_ms": 337,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-08",
    "url": "https://api.institutoconectar.net.br/api/pacientes",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/pacientes",
    "elapsed_ms": 343,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-09",
    "url": "https://api.institutoconectar.net.br/api/profissionais",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/profissionais",
    "elapsed_ms": 362,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-10",
    "url": "https://api.institutoconectar.net.br/api/prontuarios/paciente/synthetic",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/prontuarios/paciente/synthetic",
    "elapsed_ms": 360,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-11",
    "url": "https://api.institutoconectar.net.br/api/financeiro",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/financeiro",
    "elapsed_ms": 342,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-12",
    "url": "https://api.institutoconectar.net.br/api/contratos",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/contratos",
    "elapsed_ms": 347,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-13",
    "url": "https://api.institutoconectar.net.br/api/materiais",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/materiais",
    "elapsed_ms": 362,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-14",
    "url": "https://api.institutoconectar.net.br/api/laudos",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/laudos",
    "elapsed_ms": 341,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-15",
    "url": "https://api.institutoconectar.net.br/api/audit",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/audit",
    "elapsed_ms": 359,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-16",
    "url": "https://api.institutoconectar.net.br/api/agenda",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/agenda",
    "elapsed_ms": 345,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-17",
    "url": "https://api.institutoconectar.net.br/api/usuarios",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/usuarios",
    "elapsed_ms": 353,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-18",
    "url": "https://api.institutoconectar.net.br/api/arquivos",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/arquivos",
    "elapsed_ms": 409,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-19",
    "url": "https://api.institutoconectar.net.br/api/comunicacao/integracoes/status",
    "expected": 401,
    "actual": 401,
    "final_url": "https://api.institutoconectar.net.br/api/comunicacao/integracoes/status",
    "elapsed_ms": 338,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-20",
    "url": "https://api.institutoconectar.net.br/.env",
    "expected": 404,
    "actual": 404,
    "final_url": "https://api.institutoconectar.net.br/.env",
    "elapsed_ms": 387,
    "status": "CONSISTENTE"
  },
  {
    "test_id": "HTTP-21",
    "scenario": "preflight painel",
    "actual": 204,
    "allow_origin": "https://app.institutoconectar.net.br",
    "credentials": "true",
    "status": "CONSISTENTE"
  }
]
```
