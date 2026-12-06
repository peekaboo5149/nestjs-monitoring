import { INestApplication } from '@nestjs/common'
import { HealthIndicatorFunction } from '@nestjs/terminus'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import { HealthModule } from '../../lib/health/health.module.js'
import { MonitoringModule } from '../../lib/module.js'

describe('Health endpoints (e2e)', () => {
  let app: INestApplication

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [MonitoringModule.registerDefault()],
    }).compile()

    app = moduleFixture.createNestApplication({ logger: false })
    await app.init()
  })

  afterAll(async () => {
    await app.close()
  })

  it('GET /health/live returns a healthy response', async () => {
    const response = await request(app.getHttpServer())
      .get('/health/live')
      .expect(200)

    expect(response.body).toMatchObject({
      status: 'ok',
      info: {},
      error: {},
    })
  })

  it('GET /health/ready returns a healthy response', async () => {
    const response = await request(app.getHttpServer())
      .get('/health/ready')
      .expect(200)

    expect(response.body).toMatchObject({
      status: 'ok',
      info: {},
      error: {},
    })
  })

  describe('Custom readiness checks (e2e)', () => {
    let app: INestApplication | undefined

    async function createApp(readinessChecks: HealthIndicatorFunction[]) {
      const moduleFixture = await Test.createTestingModule({
        imports: [
          HealthModule.registerCustom({
            readinessChecks,
          }),
        ],
      }).compile()

      app = moduleFixture.createNestApplication({ logger: false })
      await app.init()
    }

    afterEach(async () => {
      await app?.close()
      app = undefined
    })

    it('returns 200 when the readiness check passes', async () => {
      const readinessCheck = vi.fn(async () => ({
        database: { status: 'up' as const },
      })) as unknown as HealthIndicatorFunction

      await createApp([readinessCheck])

      await request(app!.getHttpServer()).get('/health/ready').expect(200)

      expect(readinessCheck).toHaveBeenCalled()
    })

    it('returns 503 when the readiness check fails', async () => {
      const readinessCheck = vi.fn(async () => ({
        database: { status: 'down' as const },
      })) as unknown as HealthIndicatorFunction

      await createApp([readinessCheck])

      await request(app!.getHttpServer()).get('/health/ready').expect(503)
    })

    it('keeps liveness healthy when a readiness check fails', async () => {
      const readinessCheck = vi.fn(async () => ({
        database: { status: 'down' as const },
      })) as unknown as HealthIndicatorFunction

      await createApp([readinessCheck])

      await request(app!.getHttpServer()).get('/health/live').expect(200)

      expect(readinessCheck).not.toHaveBeenCalled()
    })
  })
})
