# Integridade agregada

Transação READ ONLY, timeout 5s.

```sql
BEGIN READ ONLY; SET LOCAL statement_timeout='5s'; SELECT 'adiantamentos.usuarioId' AS relacao,count(*) AS orfaos FROM public."adiantamentos" c WHERE c."usuarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."usuarioId"=p."id") UNION ALL SELECT 'agendamentos.pacienteId' AS relacao,count(*) AS orfaos FROM public."agendamentos" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'agendamentos.profissionalId' AS relacao,count(*) AS orfaos FROM public."agendamentos" c WHERE c."profissionalId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."profissionais" p WHERE c."profissionalId"=p."id") UNION ALL SELECT 'agendamentos.salaId' AS relacao,count(*) AS orfaos FROM public."agendamentos" c WHERE c."salaId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."salas" p WHERE c."salaId"=p."id") UNION ALL SELECT 'arquivos.pacienteId' AS relacao,count(*) AS orfaos FROM public."arquivos" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'audit_logs.usuarioId' AS relacao,count(*) AS orfaos FROM public."audit_logs" c WHERE c."usuarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."usuarioId"=p."id") UNION ALL SELECT 'avaliacoes.pacienteId' AS relacao,count(*) AS orfaos FROM public."avaliacoes" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'avaliacoes.profissionalId' AS relacao,count(*) AS orfaos FROM public."avaliacoes" c WHERE c."profissionalId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."profissionais" p WHERE c."profissionalId"=p."id") UNION ALL SELECT 'avaliacoes.tipoId' AS relacao,count(*) AS orfaos FROM public."avaliacoes" c WHERE c."tipoId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."tipos_avaliacao" p WHERE c."tipoId"=p."id") UNION ALL SELECT 'bloqueios_agenda.profissionalId' AS relacao,count(*) AS orfaos FROM public."bloqueios_agenda" c WHERE c."profissionalId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."profissionais" p WHERE c."profissionalId"=p."id") UNION ALL SELECT 'contatos_escolares.pacienteId' AS relacao,count(*) AS orfaos FROM public."contatos_escolares" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'contratos.pacienteId' AS relacao,count(*) AS orfaos FROM public."contratos" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'diagnosticos.pacienteId' AS relacao,count(*) AS orfaos FROM public."diagnosticos" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'evolucoes.pacienteId' AS relacao,count(*) AS orfaos FROM public."evolucoes" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'exercicios_casa.pacienteId' AS relacao,count(*) AS orfaos FROM public."exercicios_casa" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'fechamentos_caixa.usuarioId' AS relacao,count(*) AS orfaos FROM public."fechamentos_caixa" c WHERE c."usuarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."usuarioId"=p."id") UNION ALL SELECT 'frequencias.agendamentoId' AS relacao,count(*) AS orfaos FROM public."frequencias" c WHERE c."agendamentoId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."agendamentos" p WHERE c."agendamentoId"=p."id") UNION ALL SELECT 'frequencias.pacienteId' AS relacao,count(*) AS orfaos FROM public."frequencias" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'historico_progresso.metaId' AS relacao,count(*) AS orfaos FROM public."historico_progresso" c WHERE c."metaId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."metas_terapeuticas" p WHERE c."metaId"=p."id") UNION ALL SELECT 'lancamentos.colaboradorId' AS relacao,count(*) AS orfaos FROM public."lancamentos" c WHERE c."colaboradorId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."colaboradorId"=p."id") UNION ALL SELECT 'lancamentos.pacienteId' AS relacao,count(*) AS orfaos FROM public."lancamentos" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'laudos.modeloId' AS relacao,count(*) AS orfaos FROM public."laudos" c WHERE c."modeloId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."modelos_laudo" p WHERE c."modeloId"=p."id") UNION ALL SELECT 'laudos.pacienteId' AS relacao,count(*) AS orfaos FROM public."laudos" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'mensagens_chat_interno.destinatarioId' AS relacao,count(*) AS orfaos FROM public."mensagens_chat_interno" c WHERE c."destinatarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."destinatarioId"=p."id") UNION ALL SELECT 'mensagens_chat_interno.remetenteId' AS relacao,count(*) AS orfaos FROM public."mensagens_chat_interno" c WHERE c."remetenteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."remetenteId"=p."id") UNION ALL SELECT 'metas_terapeuticas.planoId' AS relacao,count(*) AS orfaos FROM public."metas_terapeuticas" c WHERE c."planoId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."planos_terapeuticos" p WHERE c."planoId"=p."id") UNION ALL SELECT 'notificacoes.usuarioId' AS relacao,count(*) AS orfaos FROM public."notificacoes" c WHERE c."usuarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."usuarioId"=p."id") UNION ALL SELECT 'planos_terapeuticos.pacienteId' AS relacao,count(*) AS orfaos FROM public."planos_terapeuticos" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'profissionais_salas.profissionalId' AS relacao,count(*) AS orfaos FROM public."profissionais_salas" c WHERE c."profissionalId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."profissionais" p WHERE c."profissionalId"=p."id") UNION ALL SELECT 'profissionais_salas.salaId' AS relacao,count(*) AS orfaos FROM public."profissionais_salas" c WHERE c."salaId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."salas" p WHERE c."salaId"=p."id") UNION ALL SELECT 'profissionais.usuarioId' AS relacao,count(*) AS orfaos FROM public."profissionais" c WHERE c."usuarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."usuarioId"=p."id") UNION ALL SELECT 'prontuarios.agendamentoId' AS relacao,count(*) AS orfaos FROM public."prontuarios" c WHERE c."agendamentoId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."agendamentos" p WHERE c."agendamentoId"=p."id") UNION ALL SELECT 'prontuarios.pacienteId' AS relacao,count(*) AS orfaos FROM public."prontuarios" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'prontuarios.profissionalId' AS relacao,count(*) AS orfaos FROM public."prontuarios" c WHERE c."profissionalId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."profissionais" p WHERE c."profissionalId"=p."id") UNION ALL SELECT 'refresh_tokens.responsavelId' AS relacao,count(*) AS orfaos FROM public."refresh_tokens" c WHERE c."responsavelId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."responsaveis" p WHERE c."responsavelId"=p."id") UNION ALL SELECT 'refresh_tokens.usuarioId' AS relacao,count(*) AS orfaos FROM public."refresh_tokens" c WHERE c."usuarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."usuarioId"=p."id") UNION ALL SELECT 'registros_ponto.usuarioId' AS relacao,count(*) AS orfaos FROM public."registros_ponto" c WHERE c."usuarioId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."usuarios" p WHERE c."usuarioId"=p."id") UNION ALL SELECT 'relatorios_escolares.contatoId' AS relacao,count(*) AS orfaos FROM public."relatorios_escolares" c WHERE c."contatoId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."contatos_escolares" p WHERE c."contatoId"=p."id") UNION ALL SELECT 'responsaveis.pacienteId' AS relacao,count(*) AS orfaos FROM public."responsaveis" c WHERE c."pacienteId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."pacientes" p WHERE c."pacienteId"=p."id") UNION ALL SELECT 'reunioes_escolares.contatoId' AS relacao,count(*) AS orfaos FROM public."reunioes_escolares" c WHERE c."contatoId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."contatos_escolares" p WHERE c."contatoId"=p."id") UNION ALL SELECT 'salas_alocacoes.profissionalId' AS relacao,count(*) AS orfaos FROM public."salas_alocacoes" c WHERE c."profissionalId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."profissionais" p WHERE c."profissionalId"=p."id") UNION ALL SELECT 'salas_alocacoes.salaId' AS relacao,count(*) AS orfaos FROM public."salas_alocacoes" c WHERE c."salaId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public."salas" p WHERE c."salaId"=p."id"); SELECT 'lancamentos_contrato_sem_fk' AS relacao,count(*) FROM lancamentos l WHERE l."contratoId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM contratos c WHERE c.id=l."contratoId"); SELECT 'consentimentos_sem_fk' AS relacao,count(*) FROM consentimentos_lgpd c WHERE NOT EXISTS (SELECT 1 FROM pacientes p WHERE p.id=c."pacienteId"); COMMIT;
```

```text
BEGIN
SET
                relacao                | orfaos 
---------------------------------------+--------
 adiantamentos.usuarioId               |      0
 agendamentos.pacienteId               |      0
 agendamentos.profissionalId           |      0
 agendamentos.salaId                   |      0
 arquivos.pacienteId                   |      0
 audit_logs.usuarioId                  |      0
 avaliacoes.pacienteId                 |      0
 avaliacoes.profissionalId             |      0
 avaliacoes.tipoId                     |      0
 bloqueios_agenda.profissionalId       |      0
 contatos_escolares.pacienteId         |      0
 contratos.pacienteId                  |      0
 diagnosticos.pacienteId               |      0
 evolucoes.pacienteId                  |      0
 exercicios_casa.pacienteId            |      0
 fechamentos_caixa.usuarioId           |      0
 frequencias.agendamentoId             |      0
 frequencias.pacienteId                |      0
 historico_progresso.metaId            |      0
 lancamentos.colaboradorId             |      0
 lancamentos.pacienteId                |      0
 laudos.modeloId                       |      0
 laudos.pacienteId                     |      0
 mensagens_chat_interno.destinatarioId |      0
 mensagens_chat_interno.remetenteId    |      0
 metas_terapeuticas.planoId            |      0
 notificacoes.usuarioId                |      0
 planos_terapeuticos.pacienteId        |      0
 profissionais_salas.profissionalId    |      0
 profissionais_salas.salaId            |      0
 profissionais.usuarioId               |      0
 prontuarios.agendamentoId             |      0
 prontuarios.pacienteId                |      0
 prontuarios.profissionalId            |      0
 refresh_tokens.responsavelId          |      0
 refresh_tokens.usuarioId              |      0
 registros_ponto.usuarioId             |      0
 relatorios_escolares.contatoId        |      0
 responsaveis.pacienteId               |      0
 reunioes_escolares.contatoId          |      0
 salas_alocacoes.profissionalId        |      0
 salas_alocacoes.salaId                |      0
(42 rows)

           relacao           | count 
-----------------------------+-------
 lancamentos_contrato_sem_fk |     0
(1 row)

        relacao        | count 
-----------------------+-------
 consentimentos_sem_fk |     0
(1 row)

COMMIT


```
