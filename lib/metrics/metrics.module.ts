import { DynamicModule } from '@nestjs/common'
import { PrometheusModule } from '@willsoto/nestjs-prometheus'
import { MetricsModuleOptions } from './metrics.interfaces.js'

/**
 * @internal
 */
export class MetricsModule {
  static registerDefault(): DynamicModule {
    return {
      module: MetricsModule,
      imports: [
        PrometheusModule.register({
          path: '/metrics',
        }),
      ],
    }
  }

  static registerCustom(options: MetricsModuleOptions = {}): DynamicModule {
    return {
      module: MetricsModule,
      imports: [
        PrometheusModule.register({
          path: '/metrics',
          ...options,
        }),
      ],
    }
  }
}
