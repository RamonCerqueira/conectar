# Métricas do snapshot de auditoria

Unidade de funcionalidade: 183 operações HTTP + 5 eventos Socket.IO + 9 fluxos locais + 7 requisitos ausentes = 204. Saúde é o único fluxo integral verificado com banco nesta auditoria. Demais fluxos não recebem aprovação E2E por testes de componentes. Failed flows/functionality = 0 por ausência de execução E2E completa de negócio, não por ausência de defeitos; 8 cenários unitários falharam e há 43 achados.

```json
{
  "total_modules": 26,
  "total_functionalities": 204,
  "consistent_functionalities": 1,
  "partial_functionalities": 7,
  "critical_functionalities": 1,
  "failed_functionalities": 0,
  "missing_functionalities": 7,
  "not_validated_functionalities": 188,
  "total_flows": 204,
  "validated_flows": 1,
  "failed_flows": 0,
  "not_end_to_end_validated_flows": 203,
  "total_tests": 49,
  "passed_tests": 34,
  "failed_tests": 10,
  "not_executed_tests": 5,
  "critical_findings": 2,
  "high_findings": 27,
  "medium_findings": 13,
  "low_findings": 1
}
```
