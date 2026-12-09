# Auditoria automática — sandbox 08/12/2026

Exit: 0

```text
Banco vazio de teste migrado; dados de produção não foram copiados.
API e Redis isolados iniciados.
PASS vínculos N:N: paciente compartilhado acessível por A/B; coordenação acessa todos; buscas, contagens, autoria e IDs alheios protegidos.
PASS documentos: compartilhamento legítimo N:N, bloqueio de arquivo alheio, anti-reatribuição e limpeza de multipart recusado.
PASS PostgreSQL real isolado: histórico e meta revertem juntos sob falha injetada; ambos os profissionais vinculados podem colaborar.
PASS cadastro em PostgreSQL: responsáveis/diagnósticos persistem com IDs e portal preservados; IDs alheios/campos extras rejeitados; rollback e limite concorrente de cinco confirmados.
PASS auditoria automática: login, acesso, alteração e 403 com identidade do servidor; responsável sem FK de funcionário; senha/token/conteúdo clínico ausentes da trilha.
PASS sessão em PostgreSQL: um sucessor em corrida de refresh; falha de insert reverte consumo; senha/desativação revogam refresh tokens.
CLINICAL_SCOPE_INTEGRATION_PASS: 153 verificações HTTP/SQL com dados exclusivamente sintéticos. Nenhum envio externo.
Banco sintético removido; processos isolados encerrados.

```
