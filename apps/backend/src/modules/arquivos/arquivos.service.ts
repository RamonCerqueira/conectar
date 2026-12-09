import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClinicalUser, patientRelationScope, assertLinkedPatient } from '../auth/clinical-access';

@Injectable()
export class ArquivosService {
  constructor(private prisma: PrismaService) {}

  async findAll(user?: ClinicalUser) {
    return this.prisma.arquivo.findMany({
      where: patientRelationScope(user),
      include: {
        paciente: { select: { id: true, nome: true, cpf: true } },
      },
      orderBy: { criadoEm: 'desc' },
    });
  }

  async findByPaciente(pacienteId: string) {
    return this.prisma.arquivo.findMany({
      where: { pacienteId },
      include: {
        paciente: { select: { id: true, nome: true } },
      },
      orderBy: { criadoEm: 'desc' },
    });
  }

  async create(data: any, user?: ClinicalUser) {
    if (user) await assertLinkedPatient(this.prisma, user, data.pacienteId);
    return this.prisma.arquivo.create({
      data,
      include: {
        paciente: { select: { id: true, nome: true } },
      },
    });
  }

  async delete(id: string) {
    return this.prisma.arquivo.delete({
      where: { id },
    });
  }
}

