import { Controller, Get, Post, Put, Delete, Body, Param, Res } from '@nestjs/common';
import { Response } from 'express';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { LaudosService } from './laudos.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ClinicalUser } from '../auth/clinical-access';

@ApiTags('laudos')
@ApiBearerAuth()
@Controller('laudos')
export class LaudosController {
  constructor(private readonly laudosService: LaudosService) {}

  @Get()
  findAll(@CurrentUser() user: ClinicalUser) {
    return this.laudosService.findAll(user);
  }

  @Get('paciente/:id')
  findByPaciente(@Param('id') id: string) {
    return this.laudosService.findByPaciente(id);
  }

  @Post()
  create(@Body() data: any) {
    return this.laudosService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.laudosService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.laudosService.delete(id);
  }

  @Get('modelos')
  findAllModelos() {
    return this.laudosService.findAllModelos();
  }

  @Get(':id/pdf')
  async downloadPdf(@Param('id') id: string, @CurrentUser() user: ClinicalUser, @Res() res: Response) {
    const buffer = await this.laudosService.gerarPdf(id, user);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="laudo-${id}.pdf"`);
    res.setHeader('Cache-Control', 'private, no-store');
    return res.send(buffer);
  }

  @Post('modelos')
  createModelo(@Body() data: any) {
    return this.laudosService.createModelo(data);
  }
}
