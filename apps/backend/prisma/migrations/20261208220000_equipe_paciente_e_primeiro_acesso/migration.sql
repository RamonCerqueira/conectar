-- Adiciona controle de troca obrigatória de senha no 1º acesso
ALTER TABLE "usuarios"
  ADD COLUMN IF NOT EXISTS "precisaTrocarSenha" BOOLEAN NOT NULL DEFAULT false;

-- Cria tabela de vínculo explícito da Equipe Multiprofissional do Paciente
CREATE TABLE IF NOT EXISTS "pacientes_profissionais" (
  "id" TEXT NOT NULL,
  "pacienteId" TEXT NOT NULL,
  "profissionalId" TEXT NOT NULL,
  "principal" BOOLEAN NOT NULL DEFAULT false,
  "ativo" BOOLEAN NOT NULL DEFAULT true,
  "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "pacientes_profissionais_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "pacientes_profissionais_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "pacientes"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "pacientes_profissionais_profissionalId_fkey" FOREIGN KEY ("profissionalId") REFERENCES "profissionais"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "pacientes_profissionais_pacienteId_profissionalId_key"
  ON "pacientes_profissionais"("pacienteId", "profissionalId");
CREATE INDEX IF NOT EXISTS "pacientes_profissionais_pacienteId_idx"
  ON "pacientes_profissionais"("pacienteId");
CREATE INDEX IF NOT EXISTS "pacientes_profissionais_profissionalId_idx"
  ON "pacientes_profissionais"("profissionalId");
