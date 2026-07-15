import { Controller, Get } from '@nestjs/common';
import {
  HealthCheck,
  HealthCheckService,
  HealthIndicatorResult,
  HealthCheckError,
} from '@nestjs/terminus';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../../prisma/prisma.service';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly prisma: PrismaService,
  ) {}

  @Get('live')
  live() {
    return { status: 'ok', service: 'ehb-franchises-api' };
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() => this.pingDatabase()]);
  }

  /** Postgres readiness probe — replaces the old Mongoose pingCheck. */
  private async pingDatabase(): Promise<HealthIndicatorResult> {
    const key = 'postgres';
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { [key]: { status: 'up' } };
    } catch (err) {
      throw new HealthCheckError('Postgres check failed', {
        [key]: { status: 'down', message: (err as Error).message },
      });
    }
  }
}
