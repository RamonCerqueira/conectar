# Integração clínica em banco vazio sintético

18/11/2026. Migrações e fixtures apenas em novo banco com prefixo conectar_audit; PostgreSQL, API e Redis isolados. Nenhuma cópia de dados reais, credencial externa ou mensagem enviada.

## Execução

Exit: 0

```text
Banco vazio de teste migrado; dados de produção não foram copiados.
API e Redis isolados iniciados.
PASS vínculos N:N: paciente compartilhado acessível por A/B; coordenação acessa todos; buscas, contagens, autoria e IDs alheios protegidos.
PASS documentos: compartilhamento legítimo N:N, bloqueio de arquivo alheio, anti-reatribuição e limpeza de multipart recusado.
PASS PostgreSQL real isolado: histórico e meta revertem juntos sob falha injetada; ambos os profissionais vinculados podem colaborar.
CLINICAL_SCOPE_INTEGRATION_PASS: 74 verificações HTTP/SQL com dados exclusivamente sintéticos. Nenhum envio externo.
Banco sintético removido; processos isolados encerrados.


```

## Reexecução expandida: N:N, sockets, sessões e perfis

Exit 0

```text
PASS: 176 verificações de permissões, projeção financeira, auditoria, cadastro/senha individual, nested writes, transação e impressão segura (somente memória).
PASS lifecycle: rotação, rollback simulado, expiração, contas desativadas, uso único, logout por titular e revogação em troca de senha/desativação.
PASS HTTP local: login/responsável bloqueados na sexta tentativa, refresh na 31ª; IPs distintos não compartilham limite. Sem banco e sem envio externo.
PASS PTS: DTO real rejeita progresso/nota/campos inválidos; atualização e histórico na mesma transação; rollback simulado em ambas as etapas. Sem banco real.
Banco vazio de teste migrado; dados de produção não foram copiados.
API e Redis isolados iniciados.
PASS vínculos N:N: paciente compartilhado acessível por A/B; coordenação acessa todos; buscas, contagens, autoria e IDs alheios protegidos.
PASS documentos: compartilhamento legítimo N:N, bloqueio de arquivo alheio, anti-reatribuição e limpeza de multipart recusado.
PASS PostgreSQL real isolado: histórico e meta revertem juntos sob falha injetada; ambos os profissionais vinculados podem colaborar.
PASS sessão em PostgreSQL: um sucessor em corrida de refresh; falha de insert reverte consumo; senha/desativação revogam refresh tokens.
CLINICAL_SCOPE_INTEGRATION_PASS: 116 verificações HTTP/SQL com dados exclusivamente sintéticos. Nenhum envio externo.
Banco sintético removido; processos isolados encerrados.


```
