import { HealthCheckService, HealthIndicatorFunction } from '@nestjs/terminus'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { HealthController } from '../../../lib/health/health.controller.js'

describe('HealthController', () => {
  const check = vi.fn()
  let controller: HealthController
  let readinessChecks: HealthIndicatorFunction[]

  beforeEach(() => {
    vi.clearAllMocks()

    readinessChecks = [vi.fn() as HealthIndicatorFunction]

    controller = new HealthController(
      { check } as unknown as HealthCheckService,
      readinessChecks,
    )
  })

  it('runs no checks for liveness', () => {
    controller.live()

    expect(check).toHaveBeenCalledWith([])
  })

  it('runs configured checks for readiness', () => {
    controller.ready()

    expect(check).toHaveBeenCalledWith(readinessChecks)
  })
})
