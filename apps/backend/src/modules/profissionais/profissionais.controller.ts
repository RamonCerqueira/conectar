import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ProfissionaisService } from './profissionais.service';
import { ClinicalUser } from '../auth/clinical-access';

@ApiTags('profissionais')
@ApiBearerAuth()
@Controller('profissionais')
export class ProfissionaisController {
  constructor(private readonly service: ProfissionaisService) {}

  @Get() async findAll(@CurrentUser() user: { perfil: string }) {
    const items = await this.service.findAll();
    if (['ADMINISTRADOR', 'DIRETOR', 'FINANCEIRO'].includes(user.perfil)) return items;
    return items.map(p => ({ id: p.id, usuarioId: p.usuarioId, nome: p.nome, tipo: p.tipo,
      especialidade: p.especialidade, especialidades: p.especialidades, foto: p.foto,
      cor: p.cor, registro: p.registro, orgaoRegistro: p.orgaoRegistro, bio: p.bio,
      formacao: p.formacao, ativo: p.ativo, salas: p.salas, usuario: { nome: p.nome } }));
  }
  @Get(':id') async findOne(@Param('id') id: string, @CurrentUser() user: ClinicalUser) {
    const item = await this.service.findOne(id);
    if (['ADMINISTRADOR', 'DIRETOR', 'FINANCEIRO'].includes(user.perfil) || item.usuarioId === user.id) return item;
    return { id: item.id, usuarioId: item.usuarioId, tipo: item.tipo, especialidade: item.especialidade,
      especialidades: item.especialidades, registro: item.registro, orgaoRegistro: item.orgaoRegistro,
      bio: item.bio, formacao: item.formacao, cor: item.cor, ativo: item.ativo,
      usuario: { id: item.usuario.id, nome: item.usuario.nome, foto: item.usuario.foto } };
  }
  @Post() create(@Body() body: any) { return this.service.create(body); }
  @Put(':id') update(@Param('id') id: string, @Body() body: any) { return this.service.update(id, body); }

  @Get(':id/agenda')
  @ApiOperation({ summary: 'Agenda do profissional por período' })
  getAgenda(
    @Param('id') id: string,
    @Query('inicio') inicio: string,
    @Query('fim') fim: string,
    @CurrentUser() user: ClinicalUser,
  ) { return this.service.getAgenda(id, inicio, fim, user); }
}
