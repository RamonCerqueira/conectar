# Execução do plano aceito — 08/12/2026

Plano autorizado para implementação e publicação. Meta global ainda em andamento.

## Publicado na VPS

1. Release com 47 fontes conferidos com o sandbox: proteção de vínculo clínico e
   autoria, matriz de acesso, senha individual para seis especialidades, impressão
   segura, autenticação/refresh, PTS, dashboard real e persistência de familiares.
   Backup: `/root/conectar-backups/release-20261208T202051Z`.
2. Reteste HTTPS: **69 verificações aprovadas, zero falhas**, somente fixtures próprias.
   Recepção e clínico alheio recebem 403; autor pode editar; colega pode ler paciente
   compartilhado sem alterar a evolução; IDs e alterações de responsável persistem.
3. Segunda release com 49 fontes inclui auditoria automática por middleware e login
   associado à identidade autenticada. Backup:
   `/root/conectar-backups/release-20261208T202813Z`.
4. Reteste da trilha: **4 verificações aprovadas, zero falhas**, usando apenas Ramon
   e seu paciente sintético. Login, consulta de paciente e prontuário registrados;
   senha, token e nome do paciente não aparecem nos metadados exportados.

Ambas as releases passaram healthchecks locais e HTTPS. Banco, projeto/anexos e
configuração Nginx/PM2 foram copiados para backup privado na VPS. Não houve migração
nessas duas releases. Esses backups ainda não equivalem a ensaio de restauração.

A trilha é gravada após o término HTTP; falha de gravação gera log do servidor.
Ainda não há fila persistente de reenvio desses eventos em caso de queda do processo.

## Interface observada

Login real de Ramon concluiu pela tela e abriu o painel. Modal de cadastro de
profissionais apresentou senha inicial de acesso com orientação e campo mascarado.
O formulário foi cancelado sem salvar outro usuário. Isso não substitui E2E de todos
os papéis, documentos e atendimentos. Ver evidência 29.

## Próximo lote em implementação

- Perfil MEDICO próprio no Prisma, backend, matriz e formulário.
- Migrações separadas: inclusão do enum e correção do perfil PSICOLOGO aplicado
  automaticamente às outras especialidades; perfis administrativos preservados.
- Dependências independentes em `/root/conectar-audit-work/20261208` para gerar o
  novo cliente Prisma sem escrever no cliente em uso pela produção.
- Identidade real no rodapé do menu; remoção do badge fixo da espera; legenda do
  gráfico em contagens; seleção de profissionais exclui conta inativada.
- Build e integração desse lote em andamento; **ainda não publicado**.

## Evidências

- [Build frontend](evidencias/25-build-release.md)
- [Manifesto da release atual](evidencias/26-release-producao.json)
- [Reteste de permissões](evidencias/27-reteste-seguranca-publicada.json)
- [Auditoria no sandbox: 153 verificações](evidencias/28-auditoria-automatica.md)
- [Interface publicada](evidencias/29-validacao-interface.md)
- [Auditoria publicada](evidencias/30-auditoria-publicada.json)

Continuam pendentes os critérios globais do [plano de 100%](15-plano-aceite-100.md),
incluindo ciclo assistencial completo, PDFs, demais regras de negócio, integrações,
restauração e conclusão específica das 24 tarefas. Não declarar 100% nesta etapa.
