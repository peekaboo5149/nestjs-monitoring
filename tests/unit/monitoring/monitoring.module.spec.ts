import { DynamicModule } from '@nestjs/common'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { HealthModule } from '../../../lib/health/health.module.js'
import { MetricsModule } from '../../../lib/metrics/metrics.module.js'
import { MonitoringModule } from '../../../lib/module.js'

describe('MonitoringModule', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('registers default metrics and health configuration', () => {
    const metricsModule = { module: MetricsModule } as DynamicModule
    const healthModule = { module: HealthModule } as DynamicModule

    const metricsSpy = vi
      .spyOn(MetricsModule, 'registerCustom')
      .mockReturnValue(metricsModule)

    const healthSpy = vi
      .spyOn(HealthModule, 'registerCustom')
      .mockReturnValue(healthModule)

    const result = MonitoringModule.registerDefault()

    expect(metricsSpy).toHaveBeenCalledWith({})
    expect(healthSpy).toHaveBeenCalledWith({})
    expect(result).toEqual({
      module: MonitoringModule,
      imports: [metricsModule, healthModule],
    })
  })

  it('passes custom metrics and health options to their modules', () => {
    const metricsModule = { module: MetricsModule } as DynamicModule
    const healthModule = { module: HealthModule } as DynamicModule

    const metricsSpy = vi
      .spyOn(MetricsModule, 'registerCustom')
      .mockReturnValue(metricsModule)

    const healthSpy = vi
      .spyOn(HealthModule, 'registerCustom')
      .mockReturnValue(healthModule)

    const options = {
      metrics: { path: '/internal/metrics' },
      health: { readinessChecks: [] },
    }

    const result = MonitoringModule.registerCustom(options)

    expect(metricsSpy).toHaveBeenCalledWith(options.metrics)
    expect(healthSpy).toHaveBeenCalledWith(options.health)
    expect(result.imports).toEqual([metricsModule, healthModule])
  })

  it('uses empty options when metrics or health options are omitted', () => {
    const metricsModule = { module: MetricsModule } as DynamicModule
    const healthModule = { module: HealthModule } as DynamicModule

    const metricsSpy = vi
      .spyOn(MetricsModule, 'registerCustom')
      .mockReturnValue(metricsModule)

    const healthSpy = vi
      .spyOn(HealthModule, 'registerCustom')
      .mockReturnValue(healthModule)

    MonitoringModule.registerCustom({ metrics: undefined, health: undefined })

    expect(metricsSpy).toHaveBeenCalledWith({})
    expect(healthSpy).toHaveBeenCalledWith({})
  })
})
