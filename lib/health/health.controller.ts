import { Controller, Get, Inject } from '@nestjs/common'
import {
  HealthCheck,
  HealthCheckService,
  HealthIndicatorFunction,
} from '@nestjs/terminus'
import { HEALTH_CHECK_OPTIONS } from './constants.js'

@Controller('health')
export class HealthController {
  constructor(
    private readonly healthService: HealthCheckService,
    @Inject(HEALTH_CHECK_OPTIONS)
    private readonly readinessChecks: HealthIndicatorFunction[],
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.healthService.check([])
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.healthService.check(this.readinessChecks)
  }
}
