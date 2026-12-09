# Validação do fluxo de atendimento — 08/12/2026

## Resultado

**O fluxo completo solicitado não está aprovado na versão publicada.**
Foram executados 128 critérios pela API HTTPS de produção: **94 aprovados e 34
reprovados**. Há verificações repetidas em três atendimentos; os 34 resultados
reprovados correspondem a **13 grupos de problemas**, não a 34 bugs independentes.

O login de Ramon foi criado e validado com perfil ADMINISTRADOR. A senha informada
foi utilizada somente na autenticação; não está registrada neste relatório.

A sessão de navegador não abriu dentro do tempo limite. Portanto, esta rodada
**não valida cliques, disposição visual, mensagens da interface, impressão no
navegador ou acessibilidade**. A ausência de campo no formulário de profissionais
foi confirmada por leitura do código publicado, não por uma sessão visual bem-sucedida.

Evidências estruturadas, sem senhas ou tokens:

- [Rodada principal — 116 critérios, 85/31](evidencias/22-fluxo-atendimento-producao.json).
- [Complemento — 12 critérios, 9/3](evidencias/23-fluxo-complementar-producao.json).
- Scripts: `scripts/verify-production-care-flow.py` e `scripts/verify-production-care-followup.py`.

## Cadastros realizados

Todos os dados clínicos são sintéticos e identificados por
`TESTE-FLUXO-20261208-195709`. Não foram usados pacientes reais nas tentativas de
acesso ou de alteração indevida. O manifesto das evidências contém os IDs para revisão.

Foram criados 36 registros principais, além de vínculos e registros automáticos:

- Três contas de equipe: recepção, financeiro e coordenação.
- Sete profissionais: psicólogo, fonoaudiólogo, psicopedagogo, neuropsicólogo,
  terapeuta ocupacional, pedagogo e médico; cada um com conta própria.
- Três pacientes, com responsáveis e descrições sintéticas de diagnóstico.
- Uma sala exclusiva e cinco agendamentos, incluindo dois de vínculo/validação.
- Três evoluções completas e três declarações salvas como texto.
- Modelo de declaração, tipo de avaliação, avaliação, plano terapêutico, meta e exercício.
- Contato e reunião escolar, material, arquivo físico e contrato sem validade.

As dez contas de teste foram inativadas ao final, via API. O administrador Ramon
permanece ativo. Os registros sintéticos foram preservados para revisão: não foram
apagados. As consultas de financeiro dos três pacientes retornaram listas vazias.
Não foram chamados endpoints de disparo de WhatsApp, e-mail, pagamento ou assinatura
de contrato. Nenhum documento criado tem validade clínica; o contrato não foi assinado.

## Percurso observado em três atendimentos

| Etapa solicitada | Resultado na produção | Evidência/limite |
|---|---|---|
| Cadastrar funcionário e criar seu login | Parcial | API cria usuário e autentica; profissional recebe perfil incorreto em seis especialidades |
| Cadastrar paciente e responsável | Passou | POST cria; GET confirma persistência |
| Recepção confirma paciente | Passou | CONFIRMADO e PRESENTE retornam 200 |
| Recepção encaminha prontuário ao profissional | Não demonstrado | Agendamento associa paciente/profissional; não há operação própria de encaminhamento nos controladores examinados |
| Profissional chama paciente | Falhou | POST `/agenda/:id/chamar` retorna 404; nenhuma etapa equivalente foi identificada nos controladores examinados |
| Liberação exclusiva do prontuário ao profissional | Falhou | A ficha já pode ser acessada por profissional sem vínculo; não depende da recepção liberar |
| Iniciar atendimento | Passou parcialmente | EM_ATENDIMENTO persiste e sala fica OCUPADA; faltam regras de transição |
| Registrar dados da sessão | Passou parcialmente | Campos de evolução persistem com paciente e autor; outro profissional consegue alterar a evolução |
| Avaliação, PTS, meta e orientação | Passou pela API | Registros salvos; progresso da meta atualizado para 50%; sem validação clínica das escalas |
| Emitir declaração/atestado e outros documentos | Falhou como emissão | Texto salva; caminhoPdf vazio; rotas testadas de PDF e atestado retornam 404 |
| Encerrar formalmente | Falhou | FINALIZADO retorna 500; enum publicado não contém esse estado |
| Liberar sala e passar ao próximo | Parcial | Reaplicar PRESENTE libera a sala, mas não comprova encerramento clínico |
| Rastrear quem fez cada ação | Falhou | Auditoria não apresentou ações dos usuários sintéticos |

**PRESENTE não equivale a atendimento concluído.** O mecanismo atual usa o mesmo
estado para presença e liberação da sala, impossibilitando distinguir com segurança
chegada, execução e término do atendimento apenas por esse campo.

## Problemas reproduzidos e prioridades

| ID | Prioridade | Problema e reprodução | Impacto | Correção e aceite |
|---|---|---|---|---|
| F01 | P0 | Profissional sem vínculo recebe 200 em ficha de paciente fictício, antes e depois do atendimento | Escopo clínico confirmado pelo usuário não é aplicado em produção | Publicar e revalidar guard/queries por vínculo; profissional alheio recebe 403, A+B vinculados acessam, coordenação/direção acessam todos |
| F02 | P0 | Recepção recebe 200 em `/prontuarios/paciente/:id` | Conteúdo clínico não é separado do acesso administrativo | Restringir conteúdo clínico por papel; recepção mantém cadastro/agenda/presença, sem corpo de prontuário |
| F03 | P0 | Fono altera por PUT a evolução criada pelo psicólogo, retornando 200, nos três pacientes sintéticos | Integridade e autoria clínica comprometidas | Autoriza edição pelo autor; regras de correção/adendo explícitas; alteração alheia 403 e conteúdo preservado |
| F04 | P1 | Seis tipos — incluindo médico — autenticam com perfil PSICOLOGO | Permissões e identidade de especialidade incorretas | Mapear os seis perfis existentes; criar perfil médico explicitamente no schema e na matriz; nunca aplicar fallback silencioso |
| F05 | P1 | `/agenda/:id/chamar` retorna 404 | Não há chamada rastreável no percurso testado | Criar chamada/rechamada com autor, horário e fila; interface do profissional e recepção atualizadas sem expor conteúdo clínico |
| F06 | P1 | Declaração salva sem caminhoPdf; download testado retorna 404 | Registro de texto não entrega documento ao paciente | Gerar PDF real a partir de conteúdo persistido, com autor, tipo, data e acesso protegido; comparar bytes e conferir conteúdo |
| F07 | P1 | `/atestados` retorna 404; não foi identificado módulo próprio nos controladores examinados | Etapa solicitada de atestado não está disponível no fluxo testado | Definir declaração/atestado/relatório por categoria profissional; implementar emissão e histórico de versões |
| F08 | P1 | FINALIZADO retorna 500 em três agendamentos | Não há término formal nem validação adequada do status recebido | Estado terminal explícito, data/autor do encerramento e DTO; status inválido 400; fechamento válido libera sala atomicamente |
| F09 | P1 | Nenhuma ação dos dez usuários aparece na auditoria consultada | Não é possível reconstruir atuação como a solicitada para Leliane | Registrar ações pelo servidor, incluindo acessos sensíveis, autoria e resultado; dados mínimos, sem senhas, tokens ou corpo completo do prontuário |
| F10 | P2 | Contato escolar com campos inválidos retorna 500 | Erro de cliente é tratado como falha interna | DTO com campos permitidos e obrigatórios, retorna 400 com mensagem útil; payload correto deve continuar criando contato |
| F11 | P1 | PUT de responsáveis retorna 200, mas GET continua com o nome antigo | Dados de contato permanecem errados apesar de aparente sucesso | Atualizar coleção em transação, com IDs e regra de preservação do acesso do responsável; teste PUT+GET verifica persistência |
| F12 | P1 | Agendamento com fim anterior ao início retorna 201 | Horários inválidos entram na agenda | Validar fim > início também na remarcação; erro 400, sem gravar linha inválida |
| F13 | P1 | CANCELADO → EM_ATENDIMENTO retorna 200 | Fluxo permite iniciar consulta cancelada sem reabertura controlada | Máquina de estados com transições e papéis permitidos; transição inválida 409/400; sem alterar sala, frequência ou cobrança |

F10 **não significa que todo cadastro escolar falha**: o complemento usou `escola`
e `professor`, conforme o contrato real, e contato/reunião foram criados. O primeiro
payload tinha `nome`/`cargo` e deveria ter sido recusado com 400 em vez de 500.

F07 documenta as rotas e o código examinados. Um 404 isolado não prova inexistência
de qualquer alternativa de impressão; essa alternativa não foi validada visualmente.

## Lacunas adicionais confirmadas por código publicado e schema

1. O formulário publicado de profissionais não envia senha definida pelo administrador.
   O teste direto da API com `senha` autenticou os profissionais; portanto, **o backend
   consegue criar acesso, mas a tela não oferece esse percurso completo**. Funcionários
   em Colaboradores possuem campos de e-mail e senha.
2. `TipoProfissional` contém MEDICO, mas `PerfilUsuario` não contém MEDICO. A correção
   local anterior rejeita tipo não mapeado; isso evita fallback, mas não entrega suporte
   médico completo. É necessária evolução coordenada de banco, backend e interface.
3. A versão publicada não aplica as proteções clínicas já testadas no sandbox em novembro.
   Aprovação no sandbox não é aprovação do que o usuário acessa na VPS.
4. A associação atual por agendamento não equivale a gestão explícita de equipe e
   liberação/revogação de atendimento. Um paciente precisa aceitar vários profissionais
   simultaneamente, sem substituição do anterior.

## Melhorias necessárias para o fluxo solicitado

Ordem proposta, sem marcar itens como concluídos antes dos testes correspondentes:

1. **Bloquear leitura e alteração indevidas (F01–F03).** Validar também responsáveis,
   financeiro, arquivos, sockets, contagens e relatórios. Preparar release/rollback e
   repetir os testes na versão efetivamente publicada.
2. **Completar criação de acesso (F04 e formulário).** Nome, e-mail de login, senha
   individual e perfil explícito; médico com suporte próprio; edição/redefinição de
   senha e inativação de conta; não atribuir todas as especialidades a psicólogo.
3. **Equipe do paciente e percurso assistencial (F05/F08/F13).** Chegada, aguardando,
   encaminhado, chamado, em atendimento e concluído; horários e autor de cada evento;
   fila individual por profissional; vários profissionais por paciente.
4. **Prontuário e documentos (F03/F06/F07/F09).** Evolução com autor e sessão corretos,
   conclusão com revisão dos campos, adendos rastreáveis, PDFs reais e controle de acesso.
   Modelos e permissões de emissão devem ser revisados pela equipe clínica responsável.
5. **Integridade cadastral e agenda (F10–F12).** Persistência real de responsáveis,
   DTOs, mensagens de erro úteis e intervalo válido. Proteger transações e concorrência
   entre sala, frequência e financeiro antes de ampliar uso.
6. **Validação visual e abrangência.** Repetir com recepcionista e profissional na UI;
   testar tablets/mobile, duas sessões simultâneas, rascunho, reconexão e próximo paciente.

## O que não foi validado nesta rodada

Não representa teste de todas as telas ou todos os 183 endpoints do inventário.
Não foram concluídos testes de caixa, repasses, holerites, ponto, assinatura digital,
envio externo, escalas clínicas validadas, reembolso, carga, restauração, concorrência
entre atendimentos reais ou navegadores. O acesso de responsável pelo portal não foi
criado nesta rodada: criar um responsável no cadastro não comprova onboarding do portal.

Os 43 achados do snapshot anterior e o adendo A44 continuam no plano original;
não foram todos reexecutados em dezembro. Este relatório acrescenta testes reais da
versão publicada e não transforma os números de aprovação em percentual de completude.

## Estado após a execução

- Ramon: administrador ativo e login validado.
- Contas sintéticas: dez inativadas; registros sintéticos preservados para revisão.
- Pacientes de teste: sem lançamentos financeiros, confirmado por GET individual.
- Sem deploy, migração ou substituição do código publicado nesta rodada.
- **Não aprovado para afirmar “fluxo completo funcionando” ou “100%”.**
