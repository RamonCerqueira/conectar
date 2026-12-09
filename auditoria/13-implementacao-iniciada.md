# Implementação após a auditoria

Data: 18/11/2026. Autorizada pelo usuário após o snapshot AUDIT_ONLY.

Os resultados e as métricas dos relatórios 01–12 descrevem a situação anterior às
correções. Permanecem preservados; não foram recalculados para aparentar aprovação
retroativa. Mudanças anteriores da implantação também foram preservadas.

## Lote 1 — A01 e A03

- Mutações de profissionais restritas a ADMINISTRADOR/DIRETOR no guard global.
- Atualizações rejeitam campos de relação, IDs de vinculação e operadores recebidos
  como objetos em campos escalares. Conta e profissional são atualizados na mesma transação.
- Impressão de modelos codifica título e conteúdo como texto HTML, incluindo
  tentativas de fechar title/injetar script, imagem e SVG.
- `scripts/verify-audit-security.cjs`: **126 verificações em memória aprovadas**,
  incluindo o handler real de impressão, permissões e payloads relacionais indevidos.
- Builds NestJS e Next.js concluídos no sandbox, além dos testes existentes de
  cadastro, isolamento do portal e tratamento de falhas de provedores.

Evidências: [regressão](evidencias/13-regressao-seguranca.md),
[build](evidencias/13-build-lote1.md).

Estado: **corrigido e testado no checkout/sandbox; não publicado**. A01 descreve
um caminho específico; a correção não elimina os riscos de bodies genéricos e
autorização em outros módulos (A02/A07).

## Lote 2 — autenticação (A06 e parte de A32)

- Login e login do responsável: cinco requisições por minuto e vinte por quinze
  minutos por IP/handler; refresh: trinta/minuto e cento e vinte/quinze minutos.
- Proxy confiável limitado a loopback, compatível com Nginx local. O teste verifica
  que dois IPs de clientes não compartilham o limite.
- Rotação do refresh token ocorre em transação; consumo condicional permite apenas
  um sucessor. Token expirado/conta desativada/portal desativado são rejeitados.
- Falha de assinatura do access token não deve perder o refresh token anterior;
  rollback foi verificado em modelo transacional em memória.
- Troca de senha e desativação revogam refresh tokens do titular na mesma transação.
  Logout remove somente o token correspondente à identidade autenticada.
- `scripts/verify-auth-lifecycle.cjs`: cenários de sessão em memória e HTTP local com
  ThrottlerGuard real aprovados. Nenhuma conta real ou credencial de produção foi usada.

Evidência: [autenticação](evidencias/14-auth-lifecycle.md),
[build e regressões](evidencias/14-build-regressao.md).

Validação adicional: corrida de refresh em PostgreSQL isolado resultou em apenas um
sucessor; falha injetada no INSERT reverteu o consumo do token anterior. Troca de
senha e desativação revogaram sessões no banco sintético.

Limites: access tokens
já emitidos continuam válidos até expiração (padrão 15 minutos), salvo conta
desativada na verificação REST; revogar refresh não revoga automaticamente todo
access token. Hashing de refresh tokens, revogação por versão e sessões WebSocket
permanecem no plano. O limitador atual usa armazenamento em memória por processo;
várias instâncias exigirão armazenamento compartilhado.

## Próximos itens

- Matriz clínica A02: regra confirmada e implementada conforme lote 3 abaixo.
- A07 e A35 receberam proteção parcial; demais pendências permanecem no relatório 11.
- Credenciais reais de Gemini/SMTP e pareamento WhatsApp não foram configurados.
- Não foram alterados produção, banco de produção, firewall, Nginx, PM2 ou arquivos
  de ambiente durante esta implementação. Sem migração e sem deploy das correções.
- `ROADMAP_100.md` não recebeu marcações indevidas: testes de componentes não
  comprovam conclusão de todos os fluxos de suas tarefas.

Sandbox: `/root/conectar-audit-work/20261117`. Dependências existentes foram
reutilizadas por links somente para leitura; builds e fontes de teste ficam nesse
diretório separado. Não copiar seu ambiente de teste para a produção.

## Lote 3 — escopo clínico e vínculo de vários profissionais

Regra confirmada: profissional acessa somente pacientes vinculados; coordenação e
direção acessam todos. O mesmo paciente pode estar vinculado a vários profissionais.
Cada profissional vinculado pode consultar o histórico compartilhado; edição de
prontuário permanece restrita ao autor.

O vínculo atual é derivado de agendamentos não cancelados ou prontuários do
profissional ativo. Não existe tabela própria de equipe assistencial no schema;
portanto, histórico de prontuário mantém o vínculo. Gestão explícita de equipe e
revogação independente desse histórico ainda precisam ser implementadas.

- Guard global verifica IDs, subrecursos, autoria e referências de arquivos.
- Listas, buscas, totais, agenda, salas, relatórios e dashboard aplicam o escopo.
- Eventos da agenda enviam apenas sinal de atualização; o cliente consulta a API
  com suas permissões. Não distribuem prontuários ou nomes via broadcast.
- Financeiro recebe projeção mínima de pacientes; dados financeiros do dashboard
  ficam restritos aos perfis autorizados.
- Cadastro de profissional exige senha individual e associa o perfil correto à
  especialidade. Alteração de especialidade atualiza o perfil na mesma transação.
- Auditoria permite leitura somente à administração/direção e remove criação de
  registros arbitrários via POST. Auditoria automática completa permanece pendente.
- PTS valida progresso/nota e grava histórico/meta em transação; rollback foi
  confirmado com falha injetada no PostgreSQL de teste.
- Controles de cadastro/contratos na interface respeitam os perfis previstos.

Evidência: [integração clínica](evidencias/19-integracao-escopo-clinico.md).
A execução expandida passou em **116 verificações HTTP/SQL** com API, Redis e banco
vazio exclusivos para teste. Cobriu paciente A+B, profissional sem vínculo,
coordenação/direção, responsável, financeiro, documentos, multipart, sockets,
cadastro, rotação concorrente e rollback real. Banco sintético removido e processos
isolados encerrados ao final. A suíte de segurança também passou em **176
verificações em memória**. Esses números não substituem o snapshot da auditoria.

## Adendo A44 — dashboard com dados fixos

Após o snapshot foi identificado uso de séries e aniversariantes fixos no dashboard.
Foram removidos e conectados aos resultados reais e filtrados da API. O total de
43 achados dos relatórios originais permanece histórico; este é um achado adicional.

## Limites e publicação

As correções permanecem no checkout e no sandbox. Não houve deploy deste lote,
migração no banco de produção ou alteração de ambiente/PM2/Nginx nesta etapa.
E2E visual, carga, restauração e conclusão integral dos 24 itens não estão comprovados.

Validação final: build NestJS aprovado na execução da evidência 19; build de produção
Next.js aprovado com exit 0 na [evidência 20](evidencias/20-build-final-escopo.md).
`git diff --check` sem erros. Teste visual em navegador permanece não executado.

## Validação posterior da produção — 08/12/2026

A pedido do usuário, foi criado o administrador Ramon e foram realizados cadastros
e três percursos sintéticos na API pública. Essa autorização posterior inclui
escrita de fixtures no banco de produção; as declarações de preservação das seções
anteriores referem-se à implementação e aos testes isolados de novembro.

Não houve publicação das correções locais. Na produção, 128 critérios resultaram
em 94 aprovações e 34 reprovações (13 grupos). Foram reproduzidos acesso clínico
indevido, edição de evolução alheia, perfil incorreto de seis especialidades e
ausência de chamada/encerramento/documentos completos. As dez contas sintéticas
foram inativadas; Ramon permanece ativo; não há cobranças dos pacientes de teste.

[Relatório da validação em produção](14-validacao-fluxo-atendimento-2026-12-08.md).

## Lote 4 — persistência de responsáveis e diagnósticos (A18/F11)

Implementado em 08/12/2026 no checkout e sandbox, **ainda não publicado**:

- DTO de atualização aceita IDs dos filhos e rejeita campos de acesso ao portal.
- Responsáveis e diagnósticos passam a ser gravados na mesma transação do paciente.
- ID recebido precisa pertencer ao paciente; não permite mover registro de outra família.
- Sem ID, a atualização tenta identificar responsável por CPF/e-mail, ou nome/parentesco
  quando não houver documentos; diagnóstico por CID/descrição. Ambiguidade retorna 400.
- Coleções são mescladas. Omitir um registro ou enviar array vazio não o exclui;
  remoção explícita e auditável é um fluxo separado ainda pendente.
- IDs, senha e ativação do portal são preservados ao editar o responsável existente.
- Principal único e limite de cinco responsáveis são validados. Lock no paciente
  impede ultrapassar o limite em duas atualizações simultâneas.
- Erro durante a gravação de diagnóstico reverte alterações anteriores de responsável.

Build NestJS e **145 verificações HTTP/SQL** aprovados na API/PostgreSQL isolados.
O teste inclui persistência por GET/banco, IDs alheios, preservação de acesso do
responsável, campos extras, duplicação, rollback real e concorrência.
O banco sintético foi removido e os processos de teste encerrados.

Evidência: [cadastro transacional](evidencias/24-cadastro-transacional.md).
Aceite global e pendências: [plano para 100%](15-plano-aceite-100.md).
