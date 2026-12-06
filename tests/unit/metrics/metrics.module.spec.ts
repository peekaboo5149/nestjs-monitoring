import { DynamicModule } from '@nestjs/common'
import { PrometheusModule } from '@willsoto/nestjs-prometheus'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MetricsModule } from '../../../lib/metrics/metrics.module.js'

describe('MetricsModule', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('registers Prometheus with the default metrics path', () => {
    const registerSpy = vi
      .spyOn(PrometheusModule, 'register')
      .mockReturnValue({ module: PrometheusModule } as DynamicModule)

    MetricsModule.registerDefault()

    expect(registerSpy).toHaveBeenCalledWith({
      path: '/metrics',
    })
  })

  it('registers Prometheus with custom options', () => {
    const registerSpy = vi
      .spyOn(PrometheusModule, 'register')
      .mockReturnValue({ module: PrometheusModule } as DynamicModule)

    MetricsModule.registerCustom({
      path: '/internal/metrics',
    })

    expect(registerSpy).toHaveBeenCalledWith({
      path: '/internal/metrics',
    })
  })

  it('uses the default path when custom options omit path', () => {
    const registerSpy = vi
      .spyOn(PrometheusModule, 'register')
      .mockReturnValue({ module: PrometheusModule } as DynamicModule)

    MetricsModule.registerCustom({})

    expect(registerSpy).toHaveBeenCalledWith({
      path: '/metrics',
    })
  })
})
