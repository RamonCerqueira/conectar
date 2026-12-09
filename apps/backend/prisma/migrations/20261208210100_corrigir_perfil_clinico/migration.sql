-- Corrige somente o perfil PSICOLOGO aplicado como padrão pelo cadastro antigo.
-- Perfis administrativos, direção, coordenação e demais escolhas são preservados.
UPDATE usuarios AS u
SET perfil = p.tipo::text::"PerfilUsuario", "atualizadoEm" = CURRENT_TIMESTAMP
FROM profissionais AS p
WHERE p."usuarioId" = u.id
  AND u.perfil = 'PSICOLOGO'
  AND p.tipo::text IN ('PSICOPEDAGOGO', 'NEUROPSICÓLOGO', 'FONOAUDIOLOGO',
                      'TERAPEUTA_OCUPACIONAL', 'PEDAGOGO', 'MEDICO');
