import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmOptionsFactory, TypeOrmModuleOptions } from '@nestjs/typeorm';

// Importar todas las entidades explícitamente para evitar problemas de path en Windows
import { Sender } from '../../senders/domain/entities/sender.entity';
import { Recipient } from '../../recipients/domain/entities/recipient.entity';
import { Experience } from '../../experiences/domain/entities/experience.entity';
import { ExperienceRecipient } from '../../experiences/domain/entities/experience-recipient.entity';
import { Content } from '../../contents/domain/entities/content.entity';
import { Message } from '../../messages/domain/entities/message.entity';
import { Challenge } from '../../challenges/domain/entities/challenge.entity';
import { Question } from '../../challenges/domain/entities/question.entity';
import { AnswerOption } from '../../challenges/domain/entities/answer-option.entity';
import { File } from '../../files/domain/entities/file.entity';
import { Task } from '../../tasks/domain/entities/task.entity';
import { Notification } from '../../notifications/domain/entities/notification.entity';
import { QrCode } from '../../qr-codes/domain/entities/qr-code.entity';
import { SharedPublication } from '../../share/domain/entities/shared-publication.entity';
import { RefreshToken } from '../../auth/domain/entities/refresh-token.entity';

@Injectable()
export class DatabaseConfig implements TypeOrmOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'mariadb',
      host: this.configService.get<string>('DB_HOST'),
      port: this.configService.get<number>('DB_PORT'),
      username: this.configService.get<string>('DB_USERNAME'),
      password: this.configService.get<string>('DB_PASSWORD'),
      database: this.configService.get<string>('DB_DATABASE'),

      ssl:
      this.configService.get<string>('DB_SSL') === 'true'
        ? {
            ca: this.configService.get<string>('DB_SSL_CA'),
            rejectUnauthorized: true,
          }
        : false,
      
      entities: [
        Sender,
        Recipient,
        Experience,
        ExperienceRecipient,
        Content,
        Message,
        Challenge,
        Question,
        AnswerOption,
        File,
        Task,
        Notification,
        QrCode,
        SharedPublication,
        RefreshToken,
      ],
      synchronize: this.configService.get<string>('DB_SYNCHRONIZE') === 'true',
      logging: this.configService.get<boolean>('DB_LOGGING') || false,
      migrations: [__dirname + '/migrations/*{.ts,.js}'],
      migrationsRun: false,
    };
  }
}
