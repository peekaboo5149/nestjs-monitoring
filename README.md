# @peekaboostore/monitoring

A reusable monitoring module for NestJS applications, providing health-check endpoints and Prometheus metrics.

## Features

- Liveness and readiness health endpoints
- Readiness checks configurable through Terminus
- Prometheus metrics endpoint
- Default configuration or custom module options

## Requirements

- Node.js 26
- NestJS 12

## Installation

```bash
npm install @peekaboostore/monitoring
```

The package declares its NestJS and monitoring runtime integrations as peer dependencies. Ensure your application uses compatible versions.

## Quick start

Import `MonitoringModule` into your root application module:

```typescript
import { Module } from '@nestjs/common'
import { MonitoringModule } from '@peekaboostore/monitoring'

@Module({
  imports: [MonitoringModule.registerDefault()],
})
export class AppModule {}
```

With the default configuration, these endpoints are available:

| Method | Endpoint        | Purpose                                                     |
| ------ | --------------- | ----------------------------------------------------------- |
| `GET`  | `/health/live`  | Reports whether the application is running                  |
| `GET`  | `/health/ready` | Reports whether the application is ready to receive traffic |
| `GET`  | `/metrics`      | Exposes metrics in Prometheus format                        |

## Custom configuration

Use `registerCustom()` to configure metrics and readiness checks:

```typescript
import { Module } from '@nestjs/common'
import { MonitoringModule } from '@peekaboostore/monitoring'

@Module({
  imports: [
    MonitoringModule.registerCustom({
      metrics: {
        // Options supported by @willsoto/nestjs-prometheus
      },
      health: {
        readinessChecks: [
          // Terminus health indicator functions
        ],
      },
    }),
  ],
})
export class AppModule {}
```

The `metrics` options are passed to `@willsoto/nestjs-prometheus`, with `/metrics` as the default path. The `health.readinessChecks` array is used by the readiness endpoint.

For the exact supported option fields, refer to the exported `MetricsModuleOptions` and `HealthModuleOptions` types.

## Health endpoints

### Liveness

`GET /health/live` checks that the application is running. It does not run the configured readiness checks.

### Readiness

`GET /health/ready` runs the configured readiness checks. Configure checks for dependencies that must be available before the application receives traffic, such as a database or message broker.

## Verify the endpoints

Start your NestJS application:

```bash
npm run start:dev
```

Then use `curl` to check the endpoints:

```bash
curl http://localhost:3000/health/live
curl http://localhost:3000/health/ready
curl http://localhost:3000/metrics
```

Replace `localhost:3000` with your application's host and port.

## License

This project is licensed under the [MIT License](LICENSE).
