<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[travis-image]: https://api.travis-ci.org/nestjs/nest.svg?branch=master
[travis-url]: https://travis-ci.org/nestjs/nest
[linux-image]: https://img.shields.io/travis/nestjs/nest/master.svg?label=linux
[linux-url]: https://travis-ci.org/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore"><img src="https://img.shields.io/npm/dm/@nestjs/core.svg" alt="NPM Downloads" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec"><img src="https://img.shields.io/badge/Donate-PayPal-dc3d53.svg"/></a>
  <a href="https://twitter.com/nestframework"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Monitoring](https://docs.nestjs.com/observability/overview) module for [Nest](https://github.com/nestjs/nest).

## Installation

```bash
$ npm i --save @peekaboostore/monitoring
```

## Quick Start

### 1. Import the MonitoringModule

Import `MonitoringModule` into your application's root module.

```typescript
// app.module.ts

import { Module } from "@nestjs/common";
import { MonitoringModule } from "@peekaboostore/monitoring";

@Module({
  imports: [MonitoringModule],
})
export class AppModule {}
```

### 2. Access the monitoring endpoints

Once your application is running, the following endpoints are available by default:

| Endpoint            | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| `GET /health/live`  | Checks whether the application is running.                  |
| `GET /health/ready` | Checks whether the application is ready to receive traffic. |
| `GET /metrics`      | Exposes application metrics in Prometheus format.           |

### 3. Custom Configuration

You can customize the monitoring endpoints using `MonitoringModule.forRoot()`.

```typescript
// app.module.ts

import { Module } from "@nestjs/common";
import { MonitoringModule } from "@peekaboostore/monitoring";

@Module({
  imports: [
    MonitoringModule.forRoot({
      metricsPath: "/actuator/prometheus",
      healthPath: "/actuator/health",
    }),
  ],
})
export class AppModule {}
```

The monitoring endpoints will now be available at:

```text
GET /actuator/health/live
GET /actuator/health/ready
GET /actuator/prometheus
```

### 4. Verify the endpoints

Start your NestJS application:

```bash
npm run start:dev
```

You can verify the monitoring endpoints using `curl`:

```bash
# Liveness
curl http://localhost:3000/health/live

# Readiness
curl http://localhost:3000/health/ready

# Prometheus metrics
curl http://localhost:3000/metrics
```

**Note:** The examples above assume the default configuration. Custom paths should be used when `MonitoringModule.forRoot()` is configured with custom options.

## License

Nest is [MIT licensed](LICENSE).
