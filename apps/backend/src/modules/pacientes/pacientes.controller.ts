import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseInterceptors,
  UploadedFile,
  HttpCode,
  HttpStatus,
  BadRequestException,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, resolve } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { PacientesService } from './pacientes.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { ListarPacientesQueryDto } from './dto/listar-pacientes.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('pacientes')
@ApiBearerAuth()
@Controller('pacientes')
export class PacientesController {
  constructor(private readonly pacientesService: PacientesService) {}

  @Post()
  @ApiOperation({ summary: 'Cadastrar novo paciente' })
  create(@Body() dto: CreatePacienteDto) {
    return this.pacientesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar pacientes com filtros e busca' })
  async findAll(@Query() query: ListarPacientesQueryDto, @CurrentUser() user: { id: string; perfil: string }) {
    const result = await this.pacientesService.findAll(query, user);
    if (user.perfil !== 'FINANCEIRO') return result;
    return {
      ...result,
      data: result.data.map(({ id, nome, cpf, status }) => ({ id, nome, cpf, status })),
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar paciente por ID' })
  findOne(@Param('id') id: string) {
    return this.pacientesService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar paciente' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePacienteDto,
  ) {
    return this.pacientesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Inativar paciente' })
  remove(@Param('id') id: string) {
    return this.pacientesService.remove(id);
  }

  @Post(':id/foto')
  @ApiOperation({ summary: 'Upload da foto do paciente' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('foto', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const dir = resolve(process.cwd(), process.env.STORAGE_PATH || './storage', 'pacientes');
          if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
          cb(null, dir);
        },
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `foto-${req.params.id}-${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
          return cb(new Error('Apenas imagens são aceitas'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    }),
  )
  uploadFoto(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('Nenhuma imagem enviada.');
    }
    return this.pacientesService.updateFoto(id, `/storage/pacientes/${file.filename}`);
  }

  // ─── Sub-recursos ─────────────────────────────────────────────
  @Get(':id/prontuarios')
  @ApiOperation({ summary: 'Histórico de prontuários do paciente' })
  getProntuarios(@Param('id') id: string) {
    return this.pacientesService.getProntuarios(id);
  }

  @Get(':id/agendamentos')
  @ApiOperation({ summary: 'Agendamentos do paciente' })
  getAgendamentos(@Param('id') id: string) {
    return this.pacientesService.getAgendamentos(id);
  }

  @Get(':id/evolucao')
  @ApiOperation({ summary: 'Linha do tempo de evolução' })
  getEvolucao(@Param('id') id: string) {
    return this.pacientesService.getEvolucao(id);
  }

  @Get(':id/financeiro')
  @ApiOperation({ summary: 'Histórico financeiro do paciente' })
  getFinanceiro(@Param('id') id: string) {
    return this.pacientesService.getFinanceiro(id);
  }

  @Get(':id/timeline')
  @ApiOperation({ summary: 'Timeline completa do paciente' })
  getTimeline(@Param('id') id: string) {
    return this.pacientesService.getTimeline(id);
  }

  // ─── Equipe Multiprofissional do Paciente ──────────────────────
  @Get(':id/equipe')
  @ApiOperation({ summary: 'Listar profissionais vinculados ao paciente' })
  getEquipe(@Param('id') id: string) {
    return this.pacientesService.getEquipe(id);
  }

  @Post(':id/equipe')
  @ApiOperation({ summary: 'Vincular profissional à equipe do paciente' })
  addProfissionalEquipe(
    @Param('id') id: string,
    @Body() body: { profissionalId: string; principal?: boolean },
  ) {
    return this.pacientesService.addProfissionalEquipe(id, body.profissionalId, Boolean(body.principal));
  }

  @Delete(':id/equipe/:profissionalId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remover profissional da equipe do paciente' })
  removeProfissionalEquipe(
    @Param('id') id: string,
    @Param('profissionalId') profissionalId: string,
  ) {
    return this.pacientesService.removeProfissionalEquipe(id, profissionalId);
  }

  // ─── Dossiê Clínico Unificado (PDF) ────────────────────────────
  @Get(':id/dossie-pdf')
  @ApiOperation({ summary: 'Emitir Dossiê Clínico Unificado do paciente em PDF' })
  async getDossiePdf(@Param('id') id: string, @Res() res: Response) {
    const buffer = await this.pacientesService.gerarDossiePdf(id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="dossie-clinico-${id}.pdf"`);
    res.setHeader('Cache-Control', 'private, no-store');
    return res.send(buffer);
  }
}
