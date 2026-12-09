import { Injectable, NotFoundException } from '@nestjs/common';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { PrismaService } from '../../prisma/prisma.service';
import { ClinicalUser, patientRelationScope } from '../auth/clinical-access';

@Injectable()
export class LaudosService {
  constructor(private prisma: PrismaService) {}

  async findAll(user?: ClinicalUser) {
    return this.prisma.laudo.findMany({
      where: patientRelationScope(user),
      include: {
        paciente: true,
        modelo: true,
      },
    });
  }

  async findByPaciente(pacienteId: string) {
    return this.prisma.laudo.findMany({
      where: { pacienteId },
      include: { modelo: true },
    });
  }

  async create(data: any) {
    return this.prisma.laudo.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.laudo.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.laudo.delete({
      where: { id },
    });
  }

  // Modelos
  async findAllModelos() {
    return this.prisma.modeloLaudo.findMany({
      where: { ativo: true },
    });
  }

  async createModelo(data: any) {
    return this.prisma.modeloLaudo.create({ data });
  }

  async gerarPdf(id: string, user?: ClinicalUser): Promise<Buffer> {
    const laudo = await this.prisma.laudo.findUnique({
      where: { id },
      include: { paciente: true, modelo: true },
    });
    if (!laudo) throw new NotFoundException('Laudo não encontrado.');

    const emissor = user?.id
      ? await this.prisma.usuario.findUnique({
          where: { id: user.id },
          include: { profissional: true },
        })
      : null;

    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
    let page = pdf.addPage([595, 842]);
    let y = 790;
    const safe = (v: string) => String(v || '').replace(/[^\x20-\x7e\xa0-\xff]/g, ' ');

    page.drawText('INSTITUTO CONECTAR — LAUDO / PARECER CLINICO', {
      x: 40, y, size: 15, font: bold, color: rgb(0.35, 0.2, 0.6),
    });
    y -= 24;
    page.drawText(safe(`Paciente: ${laudo.paciente.nome}`), { x: 40, y, size: 11, font: bold });
    y -= 16;
    page.drawText(
      safe(`Modelo: ${laudo.modelo?.nome || 'Laudo Clinico'} | Emissao: ${new Date(laudo.criadoEm).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`),
      { x: 40, y, size: 10, font },
    );
    y -= 26;

    const paragraphs = safe(laudo.conteudo).split(/\r?\n/);
    for (const para of paragraphs) {
      const words = para.split(/\s+/);
      let line = '';
      for (const word of words) {
        const next = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(next, 11) > 515 && line) {
          if (y < 90) { page = pdf.addPage([595, 842]); y = 790; }
          page.drawText(line, { x: 40, y, size: 11, font });
          y -= 16;
          line = word;
        } else {
          line = next;
        }
      }
      if (y < 90) { page = pdf.addPage([595, 842]); y = 790; }
      if (line) page.drawText(line, { x: 40, y, size: 11, font });
      y -= 18;
    }

    y = Math.min(y - 24, 150);
    if (y < 80) { page = pdf.addPage([595, 842]); y = 140; }
    page.drawText('______________________________________________', { x: 40, y, size: 10, font });
    y -= 15;
    const nomeProf = emissor?.nome || 'Equipe Clinica Instituto Conectar';
    const reg = emissor?.profissional?.registro
      ? `${emissor.profissional.orgaoRegistro || 'Registro'}: ${emissor.profissional.registro}`
      : emissor?.profissional?.tipo || '';
    page.drawText(safe(nomeProf), { x: 40, y, size: 11, font: bold });
    y -= 14;
    if (reg) page.drawText(safe(reg), { x: 40, y, size: 10, font });

    return Buffer.from(await pdf.save());
  }
}
