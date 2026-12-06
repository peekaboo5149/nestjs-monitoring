import { HealthIndicatorFunction, TerminusModule } from '@nestjs/terminus'
import { describe, expect, it, vi } from 'vitest'
import { HEALTH_CHECK_OPTIONS } from '../../../lib/health/constants.js'
import { HealthController } from '../../../lib/health/health.controller.js'
import { HealthModule } from '../../../lib/health/health.module.js'

describe('HealthModule', () => {
  it('registers default health module configuration', () => {
    const result = HealthModule.registerDefault()

    expect(result.module).toBe(HealthModule)
    expect(result.imports).toContain(TerminusModule)
    expect(result.controllers).toContain(HealthController)
    expect(result.providers).toContainEqual({
      provide: HEALTH_CHECK_OPTIONS,
      useValue: [],
    })
  })

  it('registers custom readiness checks', () => {
    const readinessCheck = vi.fn() as HealthIndicatorFunction

    const result = HealthModule.registerCustom({
      readinessChecks: [readinessCheck],
    })

    expect(result.providers).toContainEqual({
      provide: HEALTH_CHECK_OPTIONS,
      useValue: [readinessCheck],
    })
  })
})
