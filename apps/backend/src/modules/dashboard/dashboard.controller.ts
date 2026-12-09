import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ClinicalUser } from '../auth/clinical-access';

@ApiTags('dashboard')
@ApiBearerAuth()
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @ApiOperation({ summary: 'Métricas completas do dashboard' })
  getDashboard(@CurrentUser() user: ClinicalUser) {
    return this.dashboardService.getDashboard(user);
  }

  @Get('hoje')
  @ApiOperation({ summary: 'Agendamentos de hoje' })
  getHoje(@CurrentUser() user: ClinicalUser) {
    return this.dashboardService.getAgendamentosHoje(user);
  }

  @Get('alertas')
  @ApiOperation({ summary: 'Alertas importantes' })
  getAlertas(@CurrentUser() user: ClinicalUser) {
    return this.dashboardService.getAlertas(user);
  }

  @Get('aniversariantes')
  @ApiOperation({ summary: 'Aniversariantes do dia' })
  getAniversariantes(@CurrentUser() user: ClinicalUser) {
    return this.dashboardService.getAniversariantes(user);
  }

  @Get('financeiro')
  @ApiOperation({ summary: 'Resumo financeiro do mês' })
  getFinanceiro() {
    return this.dashboardService.getResumoFinanceiro();
  }
}
