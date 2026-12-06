import { HealthModuleOptions } from './health/health.interfaces.js'
import { MetricsModuleOptions } from './metrics/metrics.interfaces.js'

/**
 * @publicApi
 */
export interface MonitoringModuleOptions {
  metrics?: MetricsModuleOptions
  health?: HealthModuleOptions
}
