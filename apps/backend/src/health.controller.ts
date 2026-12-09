import { Controller, Get } from '@nestjs/common';
import { Public } from './modules/auth/decorators/public.decorator';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Get()
  async status() {
    await this.prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', service: 'conectar-api' };
  }
}
