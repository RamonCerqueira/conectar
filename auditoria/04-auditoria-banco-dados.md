# 04 — Auditoria do banco de dados

Inspeção da VPS com `pg_dump --schema-only` e consultas em transação `BEGIN READ ONLY`, sem registros pessoais no relatório. O banco real é **PostgreSQL 18.6**, não uma instância Supabase; a skill foi usada apenas para revisão de desenho/consultas Postgres.

## Comparação estrutural

43 modelos Prisma correspondem a 43 tabelas de domínio na VPS, além de `_prisma_migrations` (44 tabelas no schema). As nove migrações estão finalizadas. Isso comprova presença de tabelas, não equivalência semântica completa de campos, defaults, enums e todas as regras de negócio. Não foi executado migrate/db push.

| Modelo | Tabela real | Presença |
|---|---|---|
| Usuario | usuarios | PRESENTE |
| RefreshToken | refresh_tokens | PRESENTE |
| Profissional | profissionais | PRESENTE |
| ProfissionalSala | profissionais_salas | PRESENTE |
| Sala | salas | PRESENTE |
| SalaAlocacao | salas_alocacoes | PRESENTE |
| Paciente | pacientes | PRESENTE |
| Diagnostico | diagnosticos | PRESENTE |
| Responsavel | responsaveis | PRESENTE |
| Agendamento | agendamentos | PRESENTE |
| BloqueioAgenda | bloqueios_agenda | PRESENTE |
| ListaEspera | lista_espera | PRESENTE |
| Prontuario | prontuarios | PRESENTE |
| TipoAvaliacao | tipos_avaliacao | PRESENTE |
| Avaliacao | avaliacoes | PRESENTE |
| PlanoTerapeutico | planos_terapeuticos | PRESENTE |
| MetaTerapeutica | metas_terapeuticas | PRESENTE |
| HistoricoProgresso | historico_progresso | PRESENTE |
| Evolucao | evolucoes | PRESENTE |
| Frequencia | frequencias | PRESENTE |
| Lancamento | lancamentos | PRESENTE |
| Contrato | contratos | PRESENTE |
| ModeloContrato | modelos_contrato | PRESENTE |
| Arquivo | arquivos | PRESENTE |
| ModeloLaudo | modelos_laudo | PRESENTE |
| Laudo | laudos | PRESENTE |
| ExercicioCasa | exercicios_casa | PRESENTE |
| ContatoEscolar | contatos_escolares | PRESENTE |
| ReuniaoEscolar | reunioes_escolares | PRESENTE |
| RelatorioEscolar | relatorios_escolares | PRESENTE |
| Notificacao | notificacoes | PRESENTE |
| AuditLog | audit_logs | PRESENTE |
| ConsentimentoLGPD | consentimentos_lgpd | PRESENTE |
| Material | materiais | PRESENTE |
| Configuracao | configuracoes | PRESENTE |
| RegistroPonto | registros_ponto | PRESENTE |
| Feriado | feriados | PRESENTE |
| FechamentoCaixa | fechamentos_caixa | PRESENTE |
| Adiantamento | adiantamentos | PRESENTE |
| MensagemFila | mensagem_fila | PRESENTE |
| ChatbotPasso | chatbot_passos | PRESENTE |
| TriagemLead | triagem_leads | PRESENTE |
| MensagemChatInterno | mensagens_chat_interno | PRESENTE |

## Integridade e tipos

- 42 FKs foram extraídas do schema e consultadas por contagem de órfãos; **0 em cada uma das 42** no momento da leitura.
- As duas referências lógicas examinadas sem FK (`lancamentos.contratoId` e `consentimentos_lgpd.pacienteId`) também retornaram zero órfãos. Ausência atual de órfãos não substitui constraint.
- IDs são strings UUID geradas pelo Prisma, PKs e relacionamentos constam no schema. Valores financeiros usam Decimal(10,2); cálculos em JS convertem para Number e precisam de teste de arredondamento.
- `RegistroPonto` não possui unique(usuarioId,data); não há prevenção persistente para corrida de registro diário.
- Estados string de ponto/caixa/fila/adiantamento não têm enum/CHECK de domínio no modelo. Faixa 0–100 do progresso não tem constraint de banco detectada.
- `Responsavel.email` não é único; autenticação usa findFirst. Ambiguidade de identidade quando o mesmo email vincula mais de uma criança exige política de família/contas; não foi declarada falha de isolamento sem teste específico.

## Índices, operações e concorrência

O dump contém 34 comandos CREATE INDEX (inclui unique explícitos, exclui alguns índices de PK emitidos por constraints). As FKs não garantem índice na coluna referenciante. Avaliações, planos, arquivos, contratos, exercícios e outros filtros por paciente merecem revisão com volume realista. Não há conclusão de consulta lenta apenas por Seq Scan em tabelas pequenas.

A10–A14/A20–A23/A27/A28 detalham operações sem atomicidade/controle de concorrência. A criação de profissional e o consumo de adiantamentos já usam transações; isso não aprova todos os paths de atualização. Delete escolar executa três exclusões sequenciais e pode ficar parcial. Criar avaliação pode criar tipos duplicados por nome em corrida, pois nome não é único.

A23: timezone reportado `Etc/UTC`, enquanto regras de negócio esperam America/Sao_Paulo. Datas sem zona e setHours/startOfDay precisam de testes de fronteira.

## Evidências e limites

[Schema real](evidencias/04-schema-vps.md), [estatísticas/constraints/migrações](evidencias/04-db-estatisticas.md), [órfãos](evidencias/04-integridade-orfaos.md). `n_live_tup` é estimativa, não contagem exata. Não foram executados CRUDs ou testes de transação no banco real; falhas de meta foram reproduzidas com Prisma substituído em memória. Não há afirmação de perda de dados real nem de restauração homologada.
