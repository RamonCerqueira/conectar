import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { EscolarService } from './escolar.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ClinicalUser } from '../auth/clinical-access';

@ApiTags('escolar')
@ApiBearerAuth()
@Controller('escolar')
export class EscolarController {
  constructor(private readonly escolarService: EscolarService) {}

  @Get()
  findAll(@CurrentUser() user: ClinicalUser) {
    return this.escolarService.findAll(user);
  }

  @Get('paciente/:id')
  findContatosByPaciente(@Param('id') id: string) {
    return this.escolarService.findContatosByPaciente(id);
  }

  @Post('contatos')
  createContato(@Body() data: any) {
    return this.escolarService.createContato(data);
  }

  @Delete('contatos/:id')
  deleteContato(@Param('id') id: string) {
    return this.escolarService.deleteContato(id);
  }

  @Post('reunioes')
  createReuniao(@Body() data: any) {
    return this.escolarService.createReuniao(data);
  }

  @Delete('reunioes/:id')
  deleteReuniao(@Param('id') id: string) {
    return this.escolarService.deleteReuniao(id);
  }

  @Post('relatorios')
  createRelatorio(@Body() data: any) {
    return this.escolarService.createRelatorio(data);
  }

  @Put('relatorios/:id/enviar')
  sendRelatorio(@Param('id') id: string) {
    return this.escolarService.sendRelatorio(id);
  }
}

