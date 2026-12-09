import {
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  async login(dto: LoginDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
      include: { profissional: true },
    });

    if (!usuario || !usuario.ativo) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const senhaValida = await bcrypt.compare(dto.password, usuario.senha);
    if (!senhaValida) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Atualiza último login
    await this.prisma.usuario.update({
      where: { id: usuario.id },
      data: { ultimoLogin: new Date() },
    });

    const tokens = await this.generateTokens(usuario.id, usuario.email, usuario.perfil);

    return {
      ...tokens,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        perfil: usuario.perfil,
        foto: usuario.foto,
        profissionalId: usuario.profissional?.id,
        precisaTrocarSenha: usuario.precisaTrocarSenha,
      },
    };
  }

  async loginResponsavel(dto: LoginDto) {
    const responsavel = await this.prisma.responsavel.findFirst({
      where: { email: dto.email, ativoPortal: true },
      include: { paciente: true },
    });

    if (!responsavel || !responsavel.senhaPortal) {
      throw new UnauthorizedException('Credenciais de portal inválidas');
    }

    const senhaValida = await bcrypt.compare(dto.password, responsavel.senhaPortal);
    if (!senhaValida) {
      throw new UnauthorizedException('Credenciais de portal inválidas');
    }

    const tokens = await this.generateTokens(responsavel.id, responsavel.email!, 'PAIS');

    return {
      ...tokens,
      responsavel: {
        id: responsavel.id,
        nome: responsavel.nome,
        email: responsavel.email,
        perfil: 'PAIS',
        pacienteId: responsavel.pacienteId,
        pacienteNome: responsavel.paciente.nome,
      },
    };
  }

  async refreshTokens(token: string) {
    if (!token) {
      throw new UnauthorizedException('Refresh token não encontrado');
    }

    return this.prisma.$transaction(async tx => {
      const storedToken = await tx.refreshToken.findUnique({
        where: { token },
        include: { usuario: true, responsavel: true },
      });
      const now = new Date();
      if (!storedToken || storedToken.expiresAt <= now ||
          (storedToken.usuario && !storedToken.usuario.ativo) ||
          (storedToken.responsavel && !storedToken.responsavel.ativoPortal) ||
          (!storedToken.usuario && !storedToken.responsavel)) {
        throw new UnauthorizedException('Token expirado ou inválido');
      }
      // deleteMany é condicional: apenas uma requisição concorrente consome o token.
      const consumed = await tx.refreshToken.deleteMany({
        where: { token, expiresAt: { gt: now } },
      });
      if (consumed.count !== 1) throw new UnauthorizedException('Token já utilizado.');
      const owner = storedToken.usuario || storedToken.responsavel!;
      return this.generateTokens(
        owner.id,
        owner.email!,
        storedToken.usuario?.perfil || 'PAIS',
        tx,
      );
    });
  }

  async logout(token: string, usuarioId: string) {
    if (token) {
      await this.prisma.refreshToken.deleteMany({
        where: { token, OR: [{ usuarioId }, { responsavelId: usuarioId }] },
      });
    }

    // Log de auditoria - evita quebrar se for responsável
    const usuarioExists = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
      select: { id: true },
    });

    await this.prisma.auditLog.create({
      data: {
        usuarioId: usuarioExists ? usuarioId : null,
        acao: 'LOGOUT',
        recurso: 'auth',
        dados: !usuarioExists ? { responsavelId: usuarioId } : undefined,
      },
    });
  }

  async getProfile(usuarioId: string, perfil?: string) {
    if (perfil === 'PAIS') {
      const responsavel = await this.prisma.responsavel.findUnique({
        where: { id: usuarioId },
        select: {
          id: true,
          nome: true,
          email: true,
          telefone: true,
          pacienteId: true,
          ativoPortal: true,
        },
      });
      if (!responsavel) throw new NotFoundException('Responsável não encontrado');
      return { ...responsavel, perfil: 'PAIS' };
    }

    const usuario = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
      include: {
        profissional: {
          include: { salas: { include: { sala: true } } },
        },
      },
    });

    if (!usuario) throw new NotFoundException('Usuário não encontrado');

    const { senha, ...result } = usuario;
    return result;
  }

  private async generateTokens(
    usuarioId: string,
    email: string,
    perfil: string,
    database: Pick<Prisma.TransactionClient, 'refreshToken'> = this.prisma,
  ) {
    const payload = { sub: usuarioId, email, perfil };

    const [accessToken, refreshTokenRaw] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.config.get('JWT_SECRET'),
        expiresIn: this.config.get('JWT_EXPIRES_IN', '15m'),
      }),
      uuidv4(),
    ]);

    // Salva refresh token no banco
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const isResponsavel = perfil === 'PAIS';

    await database.refreshToken.create({
      data: {
        token: refreshTokenRaw,
        usuarioId: isResponsavel ? null : usuarioId,
        responsavelId: isResponsavel ? usuarioId : null,
        expiresAt,
      },
    });

    return { accessToken, refreshToken: refreshTokenRaw };
  }
}
