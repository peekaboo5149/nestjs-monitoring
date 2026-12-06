import { DynamicModule, Module } from '@nestjs/common'
import { TerminusModule } from '@nestjs/terminus'
import { HEALTH_CHECK_OPTIONS } from './constants.js'
import { HealthController } from './health.controller.js'
import { HealthModuleOptions } from './health.interfaces.js'

/**
 * @internal
 */
@Module({})
export class HealthModule {
  static registerDefault(): DynamicModule {
    return this.registerCustom({})
  }

  static registerCustom(options: HealthModuleOptions = {}): DynamicModule {
    return {
      module: HealthModule,
      imports: [TerminusModule],
      controllers: [HealthController],
      providers: [
        {
          provide: HEALTH_CHECK_OPTIONS,
          useValue: options.readinessChecks ?? [],
        },
      ],
    }
  }
}
