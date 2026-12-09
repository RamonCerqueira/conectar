import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RelatoriosService } from './relatorios.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ClinicalUser } from '../auth/clinical-access';

@ApiTags('relatorios')
@ApiBearerAuth()
@Controller('relatorios')
export class RelatoriosController {
  constructor(private readonly relatoriosService: RelatoriosService) {}

  @Get('pacientes')
  getPacientesReport(@CurrentUser() user: ClinicalUser) {
    return this.relatoriosService.getPacientesReport(user);
  }

  @Get('financeiro')
  getFinanceiroReport(
    @Query('de') de?: string,
    @Query('ate') ate?: string,
  ) {
    const dataDe = de ? new Date(de) : undefined;
    const dataAte = ate ? new Date(ate) : undefined;
    return this.relatoriosService.getFinanceiroReport(dataDe, dataAte);
  }

  @Get('atendimentos')
  getAtendimentosReport(
    @CurrentUser() user: ClinicalUser,
    @Query('de') de?: string,
    @Query('ate') ate?: string,
  ) {
    const dataDe = de ? new Date(de) : undefined;
    const dataAte = ate ? new Date(ate) : undefined;
    return this.relatoriosService.getAtendimentosReport(dataDe, dataAte, user);
  }
}
