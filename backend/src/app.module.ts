import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

import { DatabaseConfig } from './core/config/database.config';
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';

import { ExperiencesModule } from './experiences/experiences.module';
import { SendersModule } from './senders/senders.module';
import { RecipientsModule } from './recipients/recipients.module';
import { ContentsModule } from './contents/contents.module';
import { FilesModule } from './files/files.module';
import { MessagesModule } from './messages/messages.module';
import { ChallengesModule } from './challenges/challenges.module';
import { TasksModule } from './tasks/tasks.module';
import { NotificationsModule } from './notifications/notifications.module';
import { PublicAccessModule } from './public-access/public-access.module';
import { QrCodesModule } from './qr-codes/qr-codes.module';
import { AuthModule } from './auth/auth.module';
import { AuthGuard } from './auth/guards/auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
    }),
    TypeOrmModule.forRootAsync({
      useClass: DatabaseConfig,
    }),
    EventEmitterModule.forRoot({
      wildcard: true,
      delimiter: '.',
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    CoreModule,
    SharedModule,
    AuthModule,
    ExperiencesModule,
    SendersModule,
    RecipientsModule,
    ContentsModule,
    FilesModule,
    MessagesModule,
    ChallengesModule,
    TasksModule,
    NotificationsModule,
    PublicAccessModule,
    QrCodesModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
