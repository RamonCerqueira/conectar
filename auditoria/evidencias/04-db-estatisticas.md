# Evidência 04-db-estatisticas

Comando somente leitura; execução em 17/11/2026.

```sh
sudo -u postgres psql -X -d conectar -P pager=off -c "BEGIN READ ONLY; SELECT current_database(),current_setting('server_version'),current_setting('TimeZone'); SELECT relname,n_live_tup,n_dead_tup,seq_scan,idx_scan FROM pg_stat_user_tables ORDER BY relname; SELECT conrelid::regclass,conname,contype,convalidated FROM pg_constraint WHERE connamespace='public'::regnamespace ORDER BY conrelid::regclass::text,conname; SELECT migration_name,finished_at IS NOT NULL AS aplicada,rolled_back_at IS NOT NULL AS revertida FROM _prisma_migrations ORDER BY migration_name; SELECT extname,extversion FROM pg_extension; COMMIT;"
```

Exit code: 0

```text
BEGIN
 current_database |           current_setting           | current_setting 
------------------+-------------------------------------+-----------------
 conectar         | 18.6 (Ubuntu 18.6-0ubuntu0.26.04.1) | Etc/UTC
(1 row)

        relname         | n_live_tup | n_dead_tup | seq_scan | idx_scan 
------------------------+------------+------------+----------+----------
 _prisma_migrations     |          9 |         18 |        9 |       18
 adiantamentos          |          1 |          2 |       44 |        4
 agendamentos           |          5 |          9 |       98 |      326
 arquivos               |          2 |          5 |       76 |        9
 audit_logs             |          1 |          0 |        9 |       37
 avaliacoes             |          2 |          9 |       76 |        9
 bloqueios_agenda       |          3 |          0 |       17 |        0
 chatbot_passos         |          4 |          0 |        7 |        0
 configuracoes          |          2 |          2 |        6 |       29
 consentimentos_lgpd    |          5 |          0 |        6 |        0
 contatos_escolares     |          1 |          2 |       40 |        8
 contratos              |          2 |          2 |       45 |        0
 diagnosticos           |          8 |          9 |      141 |        0
 evolucoes              |          7 |          0 |        7 |       27
 exercicios_casa        |          3 |         11 |       70 |        2
 fechamentos_caixa      |          1 |          0 |       52 |        0
 feriados               |          9 |          0 |       12 |        0
 frequencias            |          1 |          0 |       53 |       29
 historico_progresso    |          4 |          9 |       36 |        0
 lancamentos            |          7 |         15 |      224 |      223
 laudos                 |          1 |          0 |       59 |        0
 lista_espera           |          3 |         12 |       39 |        6
 materiais              |          5 |          0 |        5 |        0
 mensagem_fila          |          4 |          4 |       18 |        2
 mensagens_chat_interno |          3 |         22 |       19 |      322
 metas_terapeuticas     |          3 |         18 |       27 |       31
 modelos_contrato       |          1 |          0 |       10 |        0
 modelos_laudo          |          1 |          0 |        5 |        1
 notificacoes           |          3 |          0 |        7 |       36
 pacientes              |          5 |         27 |      268 |      207
 planos_terapeuticos    |          1 |          9 |       78 |       12
 profissionais          |          6 |         11 |      299 |      440
 profissionais_salas    |          6 |          0 |       30 |      229
 prontuarios            |          1 |         10 |       74 |      111
 refresh_tokens         |          5 |          1 |      289 |       16
 registros_ponto        |          2 |          0 |       14 |       52
 relatorios_escolares   |          1 |          0 |       17 |        0
 responsaveis           |          5 |         24 |      177 |      235
 reunioes_escolares     |          1 |          2 |       17 |        2
 salas                  |          9 |          9 |       20 |      260
 salas_alocacoes        |          6 |          0 |        9 |       37
 tipos_avaliacao        |          2 |          9 |        5 |       31
 triagem_leads          |          2 |          7 |       15 |        0
 usuarios               |         11 |         38 |     2127 |      233
(44 rows)

        conrelid        |                     conname                     | contype | convalidated 
------------------------+-------------------------------------------------+---------+--------------
 adiantamentos          | adiantamentos_criadoEm_not_null                 | n       | t
 adiantamentos          | adiantamentos_id_not_null                       | n       | t
 adiantamentos          | adiantamentos_mesReferencia_not_null            | n       | t
 adiantamentos          | adiantamentos_pkey                              | p       | t
 adiantamentos          | adiantamentos_status_not_null                   | n       | t
 adiantamentos          | adiantamentos_usuarioId_fkey                    | f       | t
 adiantamentos          | adiantamentos_usuarioId_not_null                | n       | t
 adiantamentos          | adiantamentos_valor_not_null                    | n       | t
 agendamentos           | agendamentos_atualizadoEm_not_null              | n       | t
 agendamentos           | agendamentos_criadoEm_not_null                  | n       | t
 agendamentos           | agendamentos_dataFim_not_null                   | n       | t
 agendamentos           | agendamentos_data_not_null                      | n       | t
 agendamentos           | agendamentos_id_not_null                        | n       | t
 agendamentos           | agendamentos_pacienteId_fkey                    | f       | t
 agendamentos           | agendamentos_pacienteId_not_null                | n       | t
 agendamentos           | agendamentos_pkey                               | p       | t
 agendamentos           | agendamentos_profissionalId_fkey                | f       | t
 agendamentos           | agendamentos_profissionalId_not_null            | n       | t
 agendamentos           | agendamentos_repetirSemanal_not_null            | n       | t
 agendamentos           | agendamentos_salaId_fkey                        | f       | t
 agendamentos           | agendamentos_status_not_null                    | n       | t
 agendamentos           | agendamentos_tipo_not_null                      | n       | t
 arquivos               | arquivos_caminho_not_null                       | n       | t
 arquivos               | arquivos_criadoEm_not_null                      | n       | t
 arquivos               | arquivos_id_not_null                            | n       | t
 arquivos               | arquivos_mimeType_not_null                      | n       | t
 arquivos               | arquivos_nomeOriginal_not_null                  | n       | t
 arquivos               | arquivos_nome_not_null                          | n       | t
 arquivos               | arquivos_pacienteId_fkey                        | f       | t
 arquivos               | arquivos_pkey                                   | p       | t
 arquivos               | arquivos_tamanho_not_null                       | n       | t
 arquivos               | arquivos_tipo_not_null                          | n       | t
 audit_logs             | audit_logs_acao_not_null                        | n       | t
 audit_logs             | audit_logs_criadoEm_not_null                    | n       | t
 audit_logs             | audit_logs_id_not_null                          | n       | t
 audit_logs             | audit_logs_pkey                                 | p       | t
 audit_logs             | audit_logs_recurso_not_null                     | n       | t
 audit_logs             | audit_logs_usuarioId_fkey                       | f       | t
 avaliacoes             | avaliacoes_atualizadoEm_not_null                | n       | t
 avaliacoes             | avaliacoes_criadoEm_not_null                    | n       | t
 avaliacoes             | avaliacoes_data_not_null                        | n       | t
 avaliacoes             | avaliacoes_id_not_null                          | n       | t
 avaliacoes             | avaliacoes_pacienteId_fkey                      | f       | t
 avaliacoes             | avaliacoes_pacienteId_not_null                  | n       | t
 avaliacoes             | avaliacoes_pkey                                 | p       | t
 avaliacoes             | avaliacoes_profissionalId_fkey                  | f       | t
 avaliacoes             | avaliacoes_profissionalId_not_null              | n       | t
 avaliacoes             | avaliacoes_respostas_not_null                   | n       | t
 avaliacoes             | avaliacoes_tipoId_fkey                          | f       | t
 avaliacoes             | avaliacoes_tipoId_not_null                      | n       | t
 bloqueios_agenda       | bloqueios_agenda_criadoEm_not_null              | n       | t
 bloqueios_agenda       | bloqueios_agenda_fim_not_null                   | n       | t
 bloqueios_agenda       | bloqueios_agenda_id_not_null                    | n       | t
 bloqueios_agenda       | bloqueios_agenda_inicio_not_null                | n       | t
 bloqueios_agenda       | bloqueios_agenda_pkey                           | p       | t
 bloqueios_agenda       | bloqueios_agenda_profissionalId_fkey            | f       | t
 bloqueios_agenda       | bloqueios_agenda_profissionalId_not_null        | n       | t
 chatbot_passos         | chatbot_passos_campoChave_not_null              | n       | t
 chatbot_passos         | chatbot_passos_criadoEm_not_null                | n       | t
 chatbot_passos         | chatbot_passos_id_not_null                      | n       | t
 chatbot_passos         | chatbot_passos_ordem_not_null                   | n       | t
 chatbot_passos         | chatbot_passos_pergunta_not_null                | n       | t
 chatbot_passos         | chatbot_passos_pkey                             | p       | t
 configuracoes          | configuracoes_chave_not_null                    | n       | t
 configuracoes          | configuracoes_grupo_not_null                    | n       | t
 configuracoes          | configuracoes_id_not_null                       | n       | t
 configuracoes          | configuracoes_pkey                              | p       | t
 configuracoes          | configuracoes_valor_not_null                    | n       | t
 consentimentos_lgpd    | consentimentos_lgpd_aceito_not_null             | n       | t
 consentimentos_lgpd    | consentimentos_lgpd_criadoEm_not_null           | n       | t
 consentimentos_lgpd    | consentimentos_lgpd_id_not_null                 | n       | t
 consentimentos_lgpd    | consentimentos_lgpd_pacienteId_not_null         | n       | t
 consentimentos_lgpd    | consentimentos_lgpd_pkey                        | p       | t
 consentimentos_lgpd    | consentimentos_lgpd_tipo_not_null               | n       | t
 consentimentos_lgpd    | consentimentos_lgpd_versao_not_null             | n       | t
 contatos_escolares     | contatos_escolares_criadoEm_not_null            | n       | t
 contatos_escolares     | contatos_escolares_escola_not_null              | n       | t
 contatos_escolares     | contatos_escolares_id_not_null                  | n       | t
 contatos_escolares     | contatos_escolares_pacienteId_fkey              | f       | t
 contatos_escolares     | contatos_escolares_pacienteId_not_null          | n       | t
 contatos_escolares     | contatos_escolares_pkey                         | p       | t
 contratos              | contratos_assinado_not_null                     | n       | t
 contratos              | contratos_caminho_not_null                      | n       | t
 contratos              | contratos_criadoEm_not_null                     | n       | t
 contratos              | contratos_gerouFinanceiro_not_null              | n       | t
 contratos              | contratos_id_not_null                           | n       | t
 contratos              | contratos_pacienteId_fkey                       | f       | t
 contratos              | contratos_pacienteId_not_null                   | n       | t
 contratos              | contratos_pkey                                  | p       | t
 contratos              | contratos_tipo_not_null                         | n       | t
 contratos              | contratos_titulo_not_null                       | n       | t
 diagnosticos           | diagnosticos_data_not_null                      | n       | t
 diagnosticos           | diagnosticos_descricao_not_null                 | n       | t
 diagnosticos           | diagnosticos_id_not_null                        | n       | t
 diagnosticos           | diagnosticos_pacienteId_fkey                    | f       | t
 diagnosticos           | diagnosticos_pacienteId_not_null                | n       | t
 diagnosticos           | diagnosticos_pkey                               | p       | t
 evolucoes              | evolucoes_area_not_null                         | n       | t
 evolucoes              | evolucoes_data_not_null                         | n       | t
 evolucoes              | evolucoes_id_not_null                           | n       | t
 evolucoes              | evolucoes_pacienteId_fkey                       | f       | t
 evolucoes              | evolucoes_pacienteId_not_null                   | n       | t
 evolucoes              | evolucoes_pkey                                  | p       | t
 evolucoes              | evolucoes_valor_not_null                        | n       | t
 exercicios_casa        | exercicios_casa_criadoEm_not_null               | n       | t
 exercicios_casa        | exercicios_casa_id_not_null                     | n       | t
 exercicios_casa        | exercicios_casa_pacienteId_fkey                 | f       | t
 exercicios_casa        | exercicios_casa_pacienteId_not_null             | n       | t
 exercicios_casa        | exercicios_casa_pkey                            | p       | t
 exercicios_casa        | exercicios_casa_tipo_not_null                   | n       | t
 exercicios_casa        | exercicios_casa_titulo_not_null                 | n       | t
 fechamentos_caixa      | fechamentos_caixa_abertoEm_not_null             | n       | t
 fechamentos_caixa      | fechamentos_caixa_conferidoDinh_not_null        | n       | t
 fechamentos_caixa      | fechamentos_caixa_diferenca_not_null            | n       | t
 fechamentos_caixa      | fechamentos_caixa_id_not_null                   | n       | t
 fechamentos_caixa      | fechamentos_caixa_pkey                          | p       | t
 fechamentos_caixa      | fechamentos_caixa_saldoInicial_not_null         | n       | t
 fechamentos_caixa      | fechamentos_caixa_status_not_null               | n       | t
 fechamentos_caixa      | fechamentos_caixa_totalCartao_not_null          | n       | t
 fechamentos_caixa      | fechamentos_caixa_totalDinheiro_not_null        | n       | t
 fechamentos_caixa      | fechamentos_caixa_totalPix_not_null             | n       | t
 fechamentos_caixa      | fechamentos_caixa_usuarioId_fkey                | f       | t
 fechamentos_caixa      | fechamentos_caixa_usuarioId_not_null            | n       | t
 feriados               | feriados_criadoEm_not_null                      | n       | t
 feriados               | feriados_data_not_null                          | n       | t
 feriados               | feriados_descricao_not_null                     | n       | t
 feriados               | feriados_id_not_null                            | n       | t
 feriados               | feriados_pkey                                   | p       | t
 frequencias            | frequencias_agendamentoId_fkey                  | f       | t
 frequencias            | frequencias_agendamentoId_not_null              | n       | t
 frequencias            | frequencias_criadoEm_not_null                   | n       | t
 frequencias            | frequencias_id_not_null                         | n       | t
 frequencias            | frequencias_pacienteId_fkey                     | f       | t
 frequencias            | frequencias_pacienteId_not_null                 | n       | t
 frequencias            | frequencias_pkey                                | p       | t
 frequencias            | frequencias_status_not_null                     | n       | t
 historico_progresso    | historico_progresso_data_not_null               | n       | t
 historico_progresso    | historico_progresso_id_not_null                 | n       | t
 historico_progresso    | historico_progresso_metaId_fkey                 | f       | t
 historico_progresso    | historico_progresso_metaId_not_null             | n       | t
 historico_progresso    | historico_progresso_pkey                        | p       | t
 historico_progresso    | historico_progresso_progresso_not_null          | n       | t
 lancamentos            | lancamentos_atualizadoEm_not_null               | n       | t
 lancamentos            | lancamentos_colaboradorId_fkey                  | f       | t
 lancamentos            | lancamentos_contaCaixa_not_null                 | n       | t
 lancamentos            | lancamentos_criadoEm_not_null                   | n       | t
 lancamentos            | lancamentos_descricao_not_null                  | n       | t
 lancamentos            | lancamentos_id_not_null                         | n       | t
 lancamentos            | lancamentos_pacienteId_fkey                     | f       | t
 lancamentos            | lancamentos_pkey                                | p       | t
 lancamentos            | lancamentos_status_not_null                     | n       | t
 lancamentos            | lancamentos_tipo_not_null                       | n       | t
 lancamentos            | lancamentos_valor_not_null                      | n       | t
 laudos                 | laudos_conteudo_not_null                        | n       | t
 laudos                 | laudos_criadoEm_not_null                        | n       | t
 laudos                 | laudos_id_not_null                              | n       | t
 laudos                 | laudos_modeloId_fkey                            | f       | t
 laudos                 | laudos_modeloId_not_null                        | n       | t
 laudos                 | laudos_pacienteId_fkey                          | f       | t
 laudos                 | laudos_pacienteId_not_null                      | n       | t
 laudos                 | laudos_pkey                                     | p       | t
 laudos                 | laudos_publicado_not_null                       | n       | t
 laudos                 | laudos_revisado_not_null                        | n       | t
 lista_espera           | lista_espera_criadoEm_not_null                  | n       | t
 lista_espera           | lista_espera_id_not_null                        | n       | t
 lista_espera           | lista_espera_nome_not_null                      | n       | t
 lista_espera           | lista_espera_notificado_not_null                | n       | t
 lista_espera           | lista_espera_pkey                               | p       | t
 lista_espera           | lista_espera_telefone_not_null                  | n       | t
 materiais              | materiais_ativo_not_null                        | n       | t
 materiais              | materiais_categoria_not_null                    | n       | t
 materiais              | materiais_criadoEm_not_null                     | n       | t
 materiais              | materiais_id_not_null                           | n       | t
 materiais              | materiais_nome_not_null                         | n       | t
 materiais              | materiais_pkey                                  | p       | t
 materiais              | materiais_quantidade_not_null                   | n       | t
 mensagem_fila          | mensagem_fila_canal_not_null                    | n       | t
 mensagem_fila          | mensagem_fila_criadoEm_not_null                 | n       | t
 mensagem_fila          | mensagem_fila_destinatario_not_null             | n       | t
 mensagem_fila          | mensagem_fila_id_not_null                       | n       | t
 mensagem_fila          | mensagem_fila_mensagem_not_null                 | n       | t
 mensagem_fila          | mensagem_fila_pkey                              | p       | t
 mensagem_fila          | mensagem_fila_status_not_null                   | n       | t
 mensagens_chat_interno | mensagens_chat_interno_conteudo_not_null        | n       | t
 mensagens_chat_interno | mensagens_chat_interno_criadoEm_not_null        | n       | t
 mensagens_chat_interno | mensagens_chat_interno_destinatarioId_fkey      | f       | t
 mensagens_chat_interno | mensagens_chat_interno_destinatarioId_not_null  | n       | t
 mensagens_chat_interno | mensagens_chat_interno_id_not_null              | n       | t
 mensagens_chat_interno | mensagens_chat_interno_lida_not_null            | n       | t
 mensagens_chat_interno | mensagens_chat_interno_pkey                     | p       | t
 mensagens_chat_interno | mensagens_chat_interno_remetenteId_fkey         | f       | t
 mensagens_chat_interno | mensagens_chat_interno_remetenteId_not_null     | n       | t
 metas_terapeuticas     | metas_terapeuticas_criadoEm_not_null            | n       | t
 metas_terapeuticas     | metas_terapeuticas_id_not_null                  | n       | t
 metas_terapeuticas     | metas_terapeuticas_objetivo_not_null            | n       | t
 metas_terapeuticas     | metas_terapeuticas_pkey                         | p       | t
 metas_terapeuticas     | metas_terapeuticas_planoId_fkey                 | f       | t
 metas_terapeuticas     | metas_terapeuticas_planoId_not_null             | n       | t
 metas_terapeuticas     | metas_terapeuticas_progresso_not_null           | n       | t
 metas_terapeuticas     | metas_terapeuticas_status_not_null              | n       | t
 modelos_contrato       | modelos_contrato_atualizadoEm_not_null          | n       | t
 modelos_contrato       | modelos_contrato_conteudo_not_null              | n       | t
 modelos_contrato       | modelos_contrato_criadoEm_not_null              | n       | t
 modelos_contrato       | modelos_contrato_descricao_not_null             | n       | t
 modelos_contrato       | modelos_contrato_id_not_null                    | n       | t
 modelos_contrato       | modelos_contrato_pkey                           | p       | t
 modelos_contrato       | modelos_contrato_tipo_not_null                  | n       | t
 modelos_contrato       | modelos_contrato_titulo_not_null                | n       | t
 modelos_laudo          | modelos_laudo_ativo_not_null                    | n       | t
 modelos_laudo          | modelos_laudo_conteudo_not_null                 | n       | t
 modelos_laudo          | modelos_laudo_criadoEm_not_null                 | n       | t
 modelos_laudo          | modelos_laudo_id_not_null                       | n       | t
 modelos_laudo          | modelos_laudo_nome_not_null                     | n       | t
 modelos_laudo          | modelos_laudo_pkey                              | p       | t
 modelos_laudo          | modelos_laudo_tipo_not_null                     | n       | t
 notificacoes           | notificacoes_criadoEm_not_null                  | n       | t
 notificacoes           | notificacoes_id_not_null                        | n       | t
 notificacoes           | notificacoes_lida_not_null                      | n       | t
 notificacoes           | notificacoes_mensagem_not_null                  | n       | t
 notificacoes           | notificacoes_pkey                               | p       | t
 notificacoes           | notificacoes_tipo_not_null                      | n       | t
 notificacoes           | notificacoes_titulo_not_null                    | n       | t
 notificacoes           | notificacoes_usuarioId_fkey                     | f       | t
 notificacoes           | notificacoes_usuarioId_not_null                 | n       | t
 pacientes              | pacientes_ativo_not_null                        | n       | t
 pacientes              | pacientes_atualizadoEm_not_null                 | n       | t
 pacientes              | pacientes_criadoEm_not_null                     | n       | t
 pacientes              | pacientes_dataNascimento_not_null               | n       | t
 pacientes              | pacientes_id_not_null                           | n       | t
 pacientes              | pacientes_modeloCobranca_not_null               | n       | t
 pacientes              | pacientes_nome_not_null                         | n       | t
 pacientes              | pacientes_pkey                                  | p       | t
 pacientes              | pacientes_sexo_not_null                         | n       | t
 pacientes              | pacientes_status_not_null                       | n       | t
 planos_terapeuticos    | planos_terapeuticos_ativo_not_null              | n       | t
 planos_terapeuticos    | planos_terapeuticos_criadoEm_not_null           | n       | t
 planos_terapeuticos    | planos_terapeuticos_id_not_null                 | n       | t
 planos_terapeuticos    | planos_terapeuticos_pacienteId_fkey             | f       | t
 planos_terapeuticos    | planos_terapeuticos_pacienteId_not_null         | n       | t
 planos_terapeuticos    | planos_terapeuticos_pkey                        | p       | t
 planos_terapeuticos    | planos_terapeuticos_titulo_not_null             | n       | t
 _prisma_migrations     | _prisma_migrations_applied_steps_count_not_null | n       | t
 _prisma_migrations     | _prisma_migrations_checksum_not_null            | n       | t
 _prisma_migrations     | _prisma_migrations_id_not_null                  | n       | t
 _prisma_migrations     | _prisma_migrations_migration_name_not_null      | n       | t
 _prisma_migrations     | _prisma_migrations_pkey                         | p       | t
 _prisma_migrations     | _prisma_migrations_started_at_not_null          | n       | t
 profissionais          | profissionais_ativo_not_null                    | n       | t
 profissionais          | profissionais_atualizadoEm_not_null             | n       | t
 profissionais          | profissionais_cor_not_null                      | n       | t
 profissionais          | profissionais_criadoEm_not_null                 | n       | t
 profissionais          | profissionais_id_not_null                       | n       | t
 profissionais          | profissionais_pkey                              | p       | t
 profissionais          | profissionais_tipo_not_null                     | n       | t
 profissionais          | profissionais_usuarioId_fkey                    | f       | t
 profissionais          | profissionais_usuarioId_not_null                | n       | t
 profissionais_salas    | profissionais_salas_pkey                        | p       | t
 profissionais_salas    | profissionais_salas_profissionalId_fkey         | f       | t
 profissionais_salas    | profissionais_salas_profissionalId_not_null     | n       | t
 profissionais_salas    | profissionais_salas_salaId_fkey                 | f       | t
 profissionais_salas    | profissionais_salas_salaId_not_null             | n       | t
 prontuarios            | prontuarios_agendamentoId_fkey                  | f       | t
 prontuarios            | prontuarios_atualizadoEm_not_null               | n       | t
 prontuarios            | prontuarios_criadoEm_not_null                   | n       | t
 prontuarios            | prontuarios_data_not_null                       | n       | t
 prontuarios            | prontuarios_id_not_null                         | n       | t
 prontuarios            | prontuarios_pacienteId_fkey                     | f       | t
 prontuarios            | prontuarios_pacienteId_not_null                 | n       | t
 prontuarios            | prontuarios_pkey                                | p       | t
 prontuarios            | prontuarios_profissionalId_fkey                 | f       | t
 prontuarios            | prontuarios_profissionalId_not_null             | n       | t
 refresh_tokens         | refresh_tokens_criadoEm_not_null                | n       | t
 refresh_tokens         | refresh_tokens_expiresAt_not_null               | n       | t
 refresh_tokens         | refresh_tokens_id_not_null                      | n       | t
 refresh_tokens         | refresh_tokens_pkey                             | p       | t
 refresh_tokens         | refresh_tokens_responsavelId_fkey               | f       | t
 refresh_tokens         | refresh_tokens_token_not_null                   | n       | t
 refresh_tokens         | refresh_tokens_usuarioId_fkey                   | f       | t
 registros_ponto        | registros_ponto_atualizadoEm_not_null           | n       | t
 registros_ponto        | registros_ponto_criadoEm_not_null               | n       | t
 registros_ponto        | registros_ponto_data_not_null                   | n       | t
 registros_ponto        | registros_ponto_id_not_null                     | n       | t
 registros_ponto        | registros_ponto_pkey                            | p       | t
 registros_ponto        | registros_ponto_status_not_null                 | n       | t
 registros_ponto        | registros_ponto_usuarioId_fkey                  | f       | t
 registros_ponto        | registros_ponto_usuarioId_not_null              | n       | t
 relatorios_escolares   | relatorios_escolares_caminho_not_null           | n       | t
 relatorios_escolares   | relatorios_escolares_contatoId_fkey             | f       | t
 relatorios_escolares   | relatorios_escolares_contatoId_not_null         | n       | t
 relatorios_escolares   | relatorios_escolares_criadoEm_not_null          | n       | t
 relatorios_escolares   | relatorios_escolares_enviado_not_null           | n       | t
 relatorios_escolares   | relatorios_escolares_id_not_null                | n       | t
 relatorios_escolares   | relatorios_escolares_pkey                       | p       | t
 relatorios_escolares   | relatorios_escolares_titulo_not_null            | n       | t
 responsaveis           | responsaveis_ativoPortal_not_null               | n       | t
 responsaveis           | responsaveis_criadoEm_not_null                  | n       | t
 responsaveis           | responsaveis_grauParent_not_null                | n       | t
 responsaveis           | responsaveis_id_not_null                        | n       | t
 responsaveis           | responsaveis_isPrincipal_not_null               | n       | t
 responsaveis           | responsaveis_nome_not_null                      | n       | t
 responsaveis           | responsaveis_pacienteId_fkey                    | f       | t
 responsaveis           | responsaveis_pacienteId_not_null                | n       | t
 responsaveis           | responsaveis_pkey                               | p       | t
 reunioes_escolares     | reunioes_escolares_contatoId_fkey               | f       | t
 reunioes_escolares     | reunioes_escolares_contatoId_not_null           | n       | t
 reunioes_escolares     | reunioes_escolares_criadoEm_not_null            | n       | t
 reunioes_escolares     | reunioes_escolares_data_not_null                | n       | t
 reunioes_escolares     | reunioes_escolares_id_not_null                  | n       | t
 reunioes_escolares     | reunioes_escolares_pkey                         | p       | t
 salas                  | salas_ativa_not_null                            | n       | t
 salas                  | salas_capacidade_not_null                       | n       | t
 salas                  | salas_cor_not_null                              | n       | t
 salas                  | salas_criadoEm_not_null                         | n       | t
 salas                  | salas_id_not_null                               | n       | t
 salas                  | salas_nome_not_null                             | n       | t
 salas                  | salas_pkey                                      | p       | t
 salas                  | salas_status_not_null                           | n       | t
 salas_alocacoes        | salas_alocacoes_ativo_not_null                  | n       | t
 salas_alocacoes        | salas_alocacoes_atualizadoEm_not_null           | n       | t
 salas_alocacoes        | salas_alocacoes_criadoEm_not_null               | n       | t
 salas_alocacoes        | salas_alocacoes_horarioFim_not_null             | n       | t
 salas_alocacoes        | salas_alocacoes_horarioInicio_not_null          | n       | t
 salas_alocacoes        | salas_alocacoes_id_not_null                     | n       | t
 salas_alocacoes        | salas_alocacoes_pkey                            | p       | t
 salas_alocacoes        | salas_alocacoes_profissionalId_fkey             | f       | t
 salas_alocacoes        | salas_alocacoes_profissionalId_not_null         | n       | t
 salas_alocacoes        | salas_alocacoes_salaId_fkey                     | f       | t
 salas_alocacoes        | salas_alocacoes_salaId_not_null                 | n       | t
 tipos_avaliacao        | tipos_avaliacao_ativo_not_null                  | n       | t
 tipos_avaliacao        | tipos_avaliacao_campos_not_null                 | n       | t
 tipos_avaliacao        | tipos_avaliacao_criadoEm_not_null               | n       | t
 tipos_avaliacao        | tipos_avaliacao_id_not_null                     | n       | t
 tipos_avaliacao        | tipos_avaliacao_nome_not_null                   | n       | t
 tipos_avaliacao        | tipos_avaliacao_pkey                            | p       | t
 triagem_leads          | triagem_leads_atualizadoEm_not_null             | n       | t
 triagem_leads          | triagem_leads_criadoEm_not_null                 | n       | t
 triagem_leads          | triagem_leads_id_not_null                       | n       | t
 triagem_leads          | triagem_leads_pkey                              | p       | t
 triagem_leads          | triagem_leads_status_not_null                   | n       | t
 triagem_leads          | triagem_leads_telefone_not_null                 | n       | t
 usuarios               | usuarios_ativo_not_null                         | n       | t
 usuarios               | usuarios_atualizadoEm_not_null                  | n       | t
 usuarios               | usuarios_criadoEm_not_null                      | n       | t
 usuarios               | usuarios_email_not_null                         | n       | t
 usuarios               | usuarios_id_not_null                            | n       | t
 usuarios               | usuarios_nome_not_null                          | n       | t
 usuarios               | usuarios_perfil_not_null                        | n       | t
 usuarios               | usuarios_pkey                                   | p       | t
 usuarios               | usuarios_senha_not_null                         | n       | t
(349 rows)

           migration_name            | aplicada | revertida 
-------------------------------------+----------+-----------
 20260627111413                      | t        | f
 20260627121335                      | t        | f
 20260627122529                      | t        | f
 20260627131055                      | t        | f
 20260627134954                      | t        | f
 20260627191439                      | t        | f
 20260627204441                      | t        | f
 20260629214019                      | t        | f
 20261008120000_holerite_colaborador | t        | f
(9 rows)

 extname | extversion 
---------+------------
 plpgsql | 1.0
(1 row)

COMMIT


```
