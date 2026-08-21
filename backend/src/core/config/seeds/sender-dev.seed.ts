import * as argon2 from 'argon2';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

// Importar entidades (mismas que data-source.ts)
import { Sender, SenderRole, SenderStatus } from '../../../senders/domain/entities/sender.entity';
import { Recipient } from '../../../recipients/domain/entities/recipient.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { ExperienceRecipient } from '../../../experiences/domain/entities/experience-recipient.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { Message } from '../../../messages/domain/entities/message.entity';
import { Challenge } from '../../../challenges/domain/entities/challenge.entity';
import { Question } from '../../../challenges/domain/entities/question.entity';
import { AnswerOption } from '../../../challenges/domain/entities/answer-option.entity';
import { File } from '../../../files/domain/entities/file.entity';
import { Task } from '../../../tasks/domain/entities/task.entity';
import { Notification } from '../../../notifications/domain/entities/notification.entity';
import { SharedPublication } from '../../../share/domain/entities/shared-publication.entity';
import { QrCode } from '../../../qr-codes/domain/entities/qr-code.entity';
import { RefreshToken } from '../../../auth/domain/entities/refresh-token.entity';

// Cargar variables de entorno
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

const DEV_PASSWORD = 'Test1234!';

async function seedSenders() {
  console.log('🔧 Iniciando seed de desarrollo para Senders...\n');

  // DataSource temporal con synchronize=true para crear las columnas nuevas
  const seedDataSource = new DataSource({
    type: 'mariadb',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_DATABASE || 'experiencias_digitales',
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
    synchronize: false,  // <-- Sincroniza el esquema antes del seed
    logging: false,
  });

  try {
    await seedDataSource.initialize();
    console.log('✅ Conexión establecida y esquema sincronizado.\n');

    const senderRepository = seedDataSource.getRepository(Sender);
    const senders = await senderRepository.find();

    if (senders.length === 0) {
      console.log('⚠️  No se encontraron senders en la base de datos.');
      process.exit(0);
    }

    console.log(`📊 Senders encontrados: ${senders.length}\n`);

    for (const sender of senders) {
      let needsUpdate = false;
      const changes: string[] = [];

      if (!sender.passwordHash) {
        sender.passwordHash = await argon2.hash(DEV_PASSWORD, {
          type: argon2.argon2id,
        });
        changes.push('passwordHash');
        needsUpdate = true;
      }

      if (!sender.role) {
        sender.role = SenderRole.SENDER;
        changes.push('role=SENDER');
        needsUpdate = true;
      }

      if (!sender.status) {
        sender.status = SenderStatus.ACTIVE;
        changes.push('status=ACTIVE');
        needsUpdate = true;
      }

      if (needsUpdate) {
        await senderRepository.save(sender);
        console.log(`📝 Sender actualizado [${sender.id}]`);
        console.log(`   Nombre: ${sender.name}`);
        console.log(`   Email:  ${sender.email}`);
        console.log(`   Cambios: ${changes.join(', ')}`);
        console.log('');
      } else {
        console.log(`✅ Sender sin cambios [${sender.id}] - ${sender.name} (${sender.email})`);
      }
    }

    console.log('\n🎉 Seed completado exitosamente.');
    console.log(`🔐 Contraseña de desarrollo: "${DEV_PASSWORD}"`);
    console.log('   Todos los senders actualizados pueden iniciar sesión con su email + esta contraseña.\n');

  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    process.exit(1);
  } finally {
    if (seedDataSource.isInitialized) {
      await seedDataSource.destroy();
      console.log('🔌 Conexión cerrada.');
    }
  }
}

seedSenders();
