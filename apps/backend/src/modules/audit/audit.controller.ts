import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuditService } from './audit.service';
import { PerfisGuard } from '../auth/guards/perfis.guard';
import { Perfis } from '../auth/decorators/perfis.decorator';
import { PerfilUsuario } from '@prisma/client';

@ApiTags('audit')
@ApiBearerAuth()
@Controller('audit')
@UseGuards(PerfisGuard)
@Perfis(PerfilUsuario.ADMINISTRADOR, PerfilUsuario.DIRETOR)
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get()
  findAll() {
    return this.auditService.findAll();
  }

  @Get('usuario/:usuarioId')
  findByUsuario(@Param('usuarioId') usuarioId: string) {
    return this.auditService.findByUsuario(usuarioId);
  }

}
