import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

// Importar todas las entidades explícitamente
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
import { SharedPublication } from '../../share/domain/entities/shared-publication.entity';
import { QrCode } from '../../qr-codes/domain/entities/qr-code.entity';
import { RefreshToken } from '../../auth/domain/entities/refresh-token.entity';

// Cargar variables de entorno
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

export const AppDataSource = new DataSource({
  type: 'mariadb',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_DATABASE || 'experiencias_digitales',

  ssl:
  process.env.DB_SSL === 'true'
    ? {
        ca: process.env.DB_SSL_CA,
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
    SharedPublication,
    QrCode,
    RefreshToken,
  ],
  synchronize: false,
  logging: process.env.DB_LOGGING === 'true',
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
});
