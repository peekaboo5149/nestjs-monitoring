import { DynamicModule, Module } from '@nestjs/common'
import { HealthModule } from './health/health.module.js'
import { MetricsModule } from './metrics/metrics.module.js'
import { MonitoringModuleOptions } from './monitoring.interfaces.js'

/**
 * @publicApi
 */
@Module({})
export class MonitoringModule {
  static registerDefault(): DynamicModule {
    return this.registerCustom({})
  }

  static registerCustom(options: MonitoringModuleOptions = {}): DynamicModule {
    return {
      module: MonitoringModule,
      imports: [
        MetricsModule.registerCustom(options.metrics ?? {}),
        HealthModule.registerCustom(options.health ?? {}),
      ],
    }
  }
}
