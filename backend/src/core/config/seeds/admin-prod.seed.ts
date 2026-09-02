import 'dotenv/config';
import * as argon2 from 'argon2';
import { AppDataSource } from '../data-source';
import { Sender, SenderRole, SenderStatus } from '../../../senders/domain/entities/sender.entity';

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'Administrador';

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL y ADMIN_PASSWORD deben estar definidos');
  }

  await AppDataSource.initialize();

  try {
    const senderRepository = AppDataSource.getRepository(Sender);

    const existingAdmin = await senderRepository.findOne({
      where: { email },
    });

    if (existingAdmin) {
      console.log(`El usuario ${email} ya existe. No se creó ningún administrador.`);
      return;
    }

    const passwordHash = await argon2.hash(password);

    const admin = senderRepository.create({
      name,
      email,
      phone: null,
      whatsappNumber: null,
      passwordHash,
      role: SenderRole.ADMIN,
      status: SenderStatus.ACTIVE,
      deletedAt: null,
    });

    await senderRepository.save(admin);

    console.log(`Administrador creado correctamente: ${email}`);
  } finally {
    await AppDataSource.destroy();
  }
}

seedAdmin()
  .catch((error) => {
    console.error('Error al crear el administrador:', error);
    process.exit(1);
  });
