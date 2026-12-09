import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
@Injectable()
export class PlanoTerapeuticoService {
  constructor(private prisma: PrismaService) {}
  async findByPaciente(id: string) { return this.prisma.planoTerapeutico.findMany({ where: { pacienteId: id, ativo: true }, include: { metas: { include: { historicoProgresso: { orderBy: { data: 'desc' }, take: 5 } } } } }); }
  async create(data: any) { return this.prisma.planoTerapeutico.create({ data }); }
  async updateMeta(id: string, progresso: number, nota?: string) {
    if (!Number.isInteger(progresso) || progresso < 0 || progresso > 100 ||
        (nota !== undefined && (typeof nota !== 'string' || nota.length > 4000))) {
      throw new BadRequestException('Informe progresso inteiro de 0 a 100 e nota de até 4000 caracteres.');
    }
    return this.prisma.$transaction(async tx => {
      await tx.historicoProgresso.create({ data: { metaId: id, progresso, nota } });
      return tx.metaTerapeutica.update({ where: { id }, data: { progresso, status: progresso >= 100 ? 'CONCLUIDO' : 'EM_ANDAMENTO' }, include: { historicoProgresso: { orderBy: { data: 'desc' } } } });
    });
  }
  async addMeta(data: any) { return this.prisma.metaTerapeutica.create({ data }); }
}
