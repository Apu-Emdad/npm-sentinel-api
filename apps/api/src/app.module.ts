import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ErrorLoggerModule } from '@app/common/error-logger/error-logger.module.js';
import { HttpExceptionFilter } from '@app/common/filters/http-exception.filter.js';
import { ErrorMessageInterceptor } from '@app/common/interceptors/error-message.interceptor.js';
import { validateEnv } from '@app/common/config/env.js';
import { HealthController } from './health/health.controller.js';
import { MailModule } from '@app/infra/mail/mail.module.js';
import { PrismaModule } from '@app/infra/prisma/prisma.module.js';
import { QueueModule } from '@app/infra/queue/queue.module.js';
import { RedisModule } from '@app/infra/redis/redis.module.js';
import { TokenModule } from '@app/infra/token/token.module.js';
import { AuthGuard } from './common/guards/auth.guard.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { RolesGuard } from './common/guards/roles.guard.js';
import { ScansModule } from './modules/scans/scans.module.js';
import { UsersModule } from './modules/users/users.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validate: validateEnv,
    }),
    PrismaModule,
    RedisModule,
    MailModule,
    QueueModule,
    ErrorLoggerModule,
    TokenModule,
    AuthModule,
    UsersModule,
    ScansModule,
  ],
  controllers: [HealthController],
  providers: [
    // Order matters: AuthGuard sets request.user, RolesGuard reads it.
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    // Passes the route's @ErrorMessage to HttpExceptionFilter.
    { provide: APP_INTERCEPTOR, useClass: ErrorMessageInterceptor },
    // Sends every error that escapes a request in the Result shape.
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
  ],
})
export class AppModule {}
