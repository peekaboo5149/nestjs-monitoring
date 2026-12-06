import { HealthIndicatorFunction } from '@nestjs/terminus'

/**
 * @publicApi
 */
export interface HealthModuleOptions {
  /**
   * Health checks executed by the readiness endpoint.
   */
  readinessChecks?: HealthIndicatorFunction[]
}
