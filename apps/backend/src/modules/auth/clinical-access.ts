import { ForbiddenException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

export interface ClinicalUser { id: string; perfil: string; }

export function isRestrictedClinician(user?: ClinicalUser): boolean {
  return !!user && ['PSICOLOGO', 'PSICOPEDAGOGO', 'NEUROPSICÓLOGO',
    'FONOAUDIOLOGO', 'TERAPEUTA_OCUPACIONAL', 'PEDAGOGO', 'MEDICO', 'SUPERVISOR'].includes(user.perfil);
}

export function linkedPatientWhere(user?: ClinicalUser): Prisma.PacienteWhereInput {
  if (!isRestrictedClinician(user)) return {};
  return { OR: [
    { equipe: { some: { ativo: true, profissional: { usuarioId: user!.id, ativo: true } } } },
    { agendamentos: { some: { status: { not: 'CANCELADO' }, profissional: { usuarioId: user!.id, ativo: true } } } },
    { prontuarios: { some: { profissional: { usuarioId: user!.id, ativo: true } } } },
  ] };
}

export function patientRelationScope(user?: ClinicalUser): { paciente?: Prisma.PacienteWhereInput } {
  return isRestrictedClinician(user) ? { paciente: linkedPatientWhere(user) } : {};
}

export async function assertLinkedPatient(
  prisma: { paciente: Pick<Prisma.TransactionClient['paciente'], 'findFirst'> },
  user: ClinicalUser,
  pacienteId?: string | null,
) {
  if (!isRestrictedClinician(user)) return;
  if (typeof pacienteId !== 'string' || !pacienteId || !await prisma.paciente.findFirst({
    where: { id: pacienteId, ...linkedPatientWhere(user) }, select: { id: true },
  })) throw new ForbiddenException('Paciente não vinculado ao profissional.');
}

/** Um novo vínculo documental não pode conceder acesso a arquivo de outra criança. */
export async function assertClinicalStorageReference(
  prisma: Pick<Prisma.TransactionClient, 'paciente' | 'arquivo' | 'contrato' | 'laudo' | 'exercicioCasa' | 'lancamento'>,
  user: ClinicalUser,
  value: unknown,
) {
  if (!isRestrictedClinician(user) || value === undefined || value === null || value === '') return;
  if (typeof value !== 'string') throw new ForbiddenException('Referência de arquivo inválida.');
  let path: string;
  try { path = new URL(value, 'https://local.invalid').pathname; } catch { return; }
  if (!path.startsWith('/storage/')) return;
  const groups = await Promise.all([
    prisma.arquivo.findMany({ where: { caminho: path }, select: { pacienteId: true } }),
    prisma.contrato.findMany({ where: { caminho: path }, select: { pacienteId: true } }),
    prisma.laudo.findMany({ where: { caminhoPdf: path }, select: { pacienteId: true } }),
    prisma.exercicioCasa.findMany({ where: { OR: [{ url: { endsWith: path } }, { caminho: path }] }, select: { pacienteId: true } }),
    prisma.lancamento.findMany({ where: { comprovante: path }, select: { pacienteId: true } }),
  ]);
  const references = groups.flat();
  if (!references.length) throw new ForbiddenException('Arquivo sem vínculo clínico autorizado.');
  for (const row of references) await assertLinkedPatient(prisma, user, row.pacienteId);
}
