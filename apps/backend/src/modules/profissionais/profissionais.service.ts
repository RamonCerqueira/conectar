import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { ClinicalUser, patientRelationScope } from '../auth/clinical-access';
import { PerfilUsuario } from '@prisma/client';
import { isEmail } from 'class-validator';

const clinicalProfiles = new Map<string, PerfilUsuario>([
  ['PSICOLOGO', PerfilUsuario.PSICOLOGO], ['PSICOPEDAGOGO', PerfilUsuario.PSICOPEDAGOGO],
  ['NEUROPSICÓLOGO', PerfilUsuario.NEUROPSICÓLOGO], ['FONOAUDIOLOGO', PerfilUsuario.FONOAUDIOLOGO],
  ['TERAPEUTA_OCUPACIONAL', PerfilUsuario.TERAPEUTA_OCUPACIONAL], ['PEDAGOGO', PerfilUsuario.PEDAGOGO],
  ['MEDICO', PerfilUsuario.MEDICO],
]);
function clinicalProfile(tipo: string): PerfilUsuario {
  const perfil = clinicalProfiles.get(tipo);
  if (!perfil) throw new BadRequestException('Este tipo de profissional não possui perfil de acesso configurado.');
  return perfil;
}

@Injectable()
export class ProfissionaisService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const profissionais = await this.prisma.profissional.findMany({
      where: { ativo: true, usuario: { ativo: true } },
      include: {
        usuario: { select: { id: true, nome: true, email: true, foto: true } },
        salas: { include: { sala: { select: { id: true, nome: true } } } },
      },
      orderBy: { usuario: { nome: 'asc' } },
    });

    // Map to a clean shape for the frontend
    return profissionais.map((p) => ({
      id: p.id,
      usuarioId: p.usuarioId,
      nome: p.usuario.nome,
      email: p.usuario.email,
      foto: p.usuario.foto,
      tipo: p.tipo,
      especialidade: p.especialidade,
      especialidades: p.especialidades,
      registro: p.registro,
      orgaoRegistro: p.orgaoRegistro,
      bio: p.bio,
      formacao: p.formacao,
      cor: p.cor,
      ativo: p.ativo,
      telefone: p.telefone,
      cep: p.cep,
      logradouro: p.logradouro,
      numero: p.numero,
      complemento: p.complemento,
      bairro: p.bairro,
      cidade: p.cidade,
      uf: p.uf,
      cpfCnpj: p.cpfCnpj,
      tipoContrato: p.tipoContrato,
      cargaHoraria: p.cargaHoraria,
      salarioBase: p.salarioBase ? Number(p.salarioBase) : null,
      comissaoPorcentagem: p.comissaoPorcentagem ? Number(p.comissaoPorcentagem) : null,
      chavePix: p.chavePix,
      horariosTrabalho: p.horariosTrabalho,
      salas: p.salas.map((s) => s.sala.nome),
    }));
  }

  async findOne(id: string) {
    const prof = await this.prisma.profissional.findUnique({
      where: { id },
      include: {
        usuario: { select: { id: true, nome: true, email: true, foto: true } },
        salas: { include: { sala: true } },
        bloqueios: { where: { fim: { gte: new Date() } }, orderBy: { inicio: 'asc' } },
      },
    });
    if (!prof) throw new NotFoundException('Profissional não encontrado');
    return prof;
  }

  // Create a new professional (creates Usuario + Profissional)
  async create(data: {
    nome: string;
    email: string;
    senha: string;
    tipo: string;
    especialidade?: string;
    especialidades?: string[];
    registro?: string;
    orgaoRegistro?: string;
    bio?: string;
    formacao?: string;
    cor?: string;
    telefone?: string;
    cep?: string;
    logradouro?: string;
    numero?: string;
    complemento?: string;
    bairro?: string;
    cidade?: string;
    uf?: string;
    cpfCnpj?: string;
    tipoContrato?: string;
    cargaHoraria?: string;
    salarioBase?: number;
    comissaoPorcentagem?: number;
    chavePix?: string;
    horariosTrabalho?: any;
  }) {
    if (typeof data.nome !== 'string' || !data.nome.trim() || typeof data.email !== 'string' || !isEmail(data.email.trim())) {
      throw new BadRequestException('Informe nome e e-mail de acesso válidos.');
    }
    data = { ...data, nome: data.nome.trim(), email: data.email.trim().toLowerCase() };
    if (typeof data.senha !== 'string' || data.senha.length < 8 || Buffer.byteLength(data.senha, 'utf8') > 72) {
      throw new BadRequestException('Informe uma senha inicial com pelo menos 8 caracteres e até 72 bytes.');
    }
    const perfil = clinicalProfile(data.tipo);
    // Check if email already exists
    const existing = await this.prisma.usuario.findUnique({ where: { email: data.email } });
    if (existing) throw new ConflictException('Email já cadastrado no sistema.');

    const { nome, email, senha, tipo, especialidade, especialidades,
      registro, orgaoRegistro, bio, formacao, cor, telefone, cep, logradouro, numero,
      complemento, bairro, cidade, uf, cpfCnpj, tipoContrato, cargaHoraria,
      salarioBase, comissaoPorcentagem, chavePix, horariosTrabalho } = data;

    // Create usuario + profissional in a transaction
    const result = await this.prisma.$transaction(async (tx) => {
      const hash = await bcrypt.hash(senha, parseInt(process.env.BCRYPT_ROUNDS || '12'));

      const usuario = await tx.usuario.create({
        data: {
          nome,
          email,
          senha: hash,
          perfil,
          precisaTrocarSenha: true,
        },
      });

      const profissional = await tx.profissional.create({
        data: {
          usuarioId: usuario.id,
          tipo: tipo as any,
          especialidade: especialidade || null,
          especialidades: especialidades || [],
          registro: registro || null,
          orgaoRegistro: orgaoRegistro || null,
          bio: bio || null,
          formacao: formacao || null,
          cor: cor || '#7c3aed',
          telefone: telefone || null,
          cep: cep || null,
          logradouro: logradouro || null,
          numero: numero || null,
          complemento: complemento || null,
          bairro: bairro || null,
          cidade: cidade || null,
          uf: uf || null,
          cpfCnpj: cpfCnpj || null,
          tipoContrato: tipoContrato || 'CLT',
          cargaHoraria: cargaHoraria || null,
          salarioBase: salarioBase ? salarioBase : null,
          comissaoPorcentagem: comissaoPorcentagem ? comissaoPorcentagem : null,
          chavePix: chavePix || null,
          horariosTrabalho: horariosTrabalho || null,
        },
        include: {
          usuario: { select: { id: true, nome: true, email: true } },
        },
      });

      return profissional;
    });

    return result;
  }

  async update(id: string, data: any) {
    const allowedFields = new Set([
      'nome', 'email', 'foto', 'tipo', 'especialidade', 'especialidades',
      'registro', 'orgaoRegistro', 'bio', 'formacao', 'cor', 'ativo',
      'telefone', 'cep', 'logradouro', 'numero', 'complemento', 'bairro',
      'cidade', 'uf', 'cpfCnpj', 'tipoContrato', 'cargaHoraria',
      'salarioBase', 'comissaoPorcentagem', 'chavePix', 'horariosTrabalho',
    ]);
    if (!data || typeof data !== 'object' || Array.isArray(data) ||
        Object.keys(data).some(key => !allowedFields.has(key))) {
      throw new BadRequestException('Campos de atualização de profissional não permitidos.');
    }
    // Nunca encaminhar relações/operadores de atualização recebidos na requisição.
    for (const [key, value] of Object.entries(data)) {
      if (key === 'horariosTrabalho' || value === null || value === undefined) continue;
      if (key === 'especialidades') {
        if (!Array.isArray(value) || value.some(item => typeof item !== 'string')) {
          throw new BadRequestException('Especialidades inválidas.');
        }
      } else if (key === 'salarioBase' || key === 'comissaoPorcentagem') {
        if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 ||
            (key === 'comissaoPorcentagem' && value > 100)) {
          throw new BadRequestException('Valores financeiros do profissional inválidos.');
        }
      } else if (key === 'ativo') {
        if (typeof value !== 'boolean') throw new BadRequestException('Situação inválida.');
      } else if (typeof value !== 'string') {
        throw new BadRequestException('Dados de atualização do profissional inválidos.');
      }
    }
    const profissional = await this.findOne(id);
    const { nome, email, foto, ...profData } = data;
    if (email !== undefined && (typeof email !== 'string' || !isEmail(email.trim()))) {
      throw new BadRequestException('Informe um e-mail de acesso válido.');
    }
    const perfil = data.tipo === undefined ? undefined : clinicalProfile(data.tipo);
    return this.prisma.$transaction(async tx => {
      if (nome !== undefined || email !== undefined || foto !== undefined || perfil !== undefined) {
        await tx.usuario.update({
          where: { id: profissional.usuarioId },
          data: {
            ...(nome !== undefined && { nome }),
            ...(email !== undefined && { email: email.trim().toLowerCase() }),
            ...(foto !== undefined && { foto }),
            ...(perfil !== undefined && { perfil }),
          },
        });
      }
      return tx.profissional.update({ where: { id }, data: profData });
    });
  }

  async getAgenda(id: string, inicio: string, fim: string, user?: ClinicalUser) {
    return this.prisma.agendamento.findMany({
      where: {
        profissionalId: id,
        ...patientRelationScope(user),
        data: { gte: new Date(inicio), lte: new Date(fim) },
      },
      include: {
        paciente: { select: { id: true, nome: true, foto: true } },
        sala: true,
        frequencia: true,
      },
      orderBy: { data: 'asc' },
    });
  }
}
