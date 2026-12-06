import { PrometheusOptions } from '@willsoto/nestjs-prometheus'

/**
 * @publicApi
 */
export interface MetricsModuleOptions extends PrometheusOptions {
  path?: string
}
