import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, resolve } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { ApiTags, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { ArquivosService } from './arquivos.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ClinicalUser } from '../auth/clinical-access';
import { unlink } from 'fs/promises';

const uploadDir = resolve(process.cwd(), process.env.STORAGE_PATH || './storage', 'uploads');
if (!existsSync(uploadDir)) {
  mkdirSync(uploadDir, { recursive: true });
}

@ApiTags('arquivos')
@ApiBearerAuth()
@Controller('arquivos')
export class ArquivosController {
  constructor(private readonly arquivosService: ArquivosService) {}

  @Get()
  findAll(@CurrentUser() user: ClinicalUser) {
    return this.arquivosService.findAll(user);
  }

  @Get('paciente/:id')
  findByPaciente(@Param('id') id: string) {
    return this.arquivosService.findByPaciente(id);
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          cb(null, uploadDir);
        },
        filename: (req, file, cb) => {
          const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          const ext = extname(file.originalname).toLowerCase();
          cb(null, `${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        const allowedMime = /^(application\/pdf|image\/(jpeg|jpg|png|webp)|text\/plain|audio\/(mpeg|mp3|wav|ogg|webm)|video\/(mp4|webm)|application\/(msword|vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet)|vnd\.ms-excel))$/i;
        const allowedExt = /^\.(pdf|jpe?g|png|webp|txt|mp3|wav|ogg|webm|mp4|docx?|xlsx?)$/i;
        const ext = extname(file.originalname || '').toLowerCase();
        if (!allowedMime.test(file.mimetype || '') || !allowedExt.test(ext)) {
          return cb(new BadRequestException('Tipo de arquivo não permitido. Envie PDF, imagem, áudio, vídeo ou documento Office.'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
    }),
  )
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any,
    @CurrentUser() user: ClinicalUser,
  ) {
    if (!file) {
      throw new BadRequestException('Nenhum arquivo enviado.');
    }

    try { return await this.arquivosService.create({
      pacienteId: body.pacienteId || null,
      nome: body.nome || file.originalname,
      nomeOriginal: file.originalname,
      caminho: `/storage/uploads/${file.filename}`,
      tipo: body.tipo || 'DOCUMENTO',
      mimeType: file.mimetype,
      tamanho: file.size,
    }, user); } catch (error) {
      await unlink(file.path).catch(() => console.warn('Falha ao limpar upload não registrado.'));
      throw error;
    }
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.arquivosService.delete(id);
  }
}

