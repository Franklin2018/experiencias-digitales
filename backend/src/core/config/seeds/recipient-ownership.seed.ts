import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

// Cargar variables de entorno del proyecto antes de cualquier lectura de process.env
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

/**
 * Seed: Asignar ownership de destinatarios existentes (Fase 6.x — Sprint 8)
 *
 * Ejecutar DESPUÉS de que TypeORM haya sincronizado la columna sender_id
 * y ANTES de cambiar nullable: true → nullable: false.
 *
 * Uso:
 *   npx ts-node src/core/config/seeds/recipient-ownership.seed.ts
 */

const FRANKLIN_ID = '7f85a54c-7d1b-4c9a-977f-4d7dd47a3bf7';
const JUAN_ID     = '7eb07616-9447-4acc-bce8-7bc4b58d2e54';
const LENNY_ID    = '7a5593b6-ff12-4abc-b3db-df50dd388e15';
const MARIA_ID    = 'e23c6041-3331-4040-a8f7-8f440cec66e3';

async function runSeed() {
  const dataSource = new DataSource({
    type: 'mariadb',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'experiencias_digitales',
    entities: [],
    synchronize: false,
  });

  await dataSource.initialize();
  console.log('🔗 Conectado a MariaDB');

  try {
    // Asignar ownership
    await dataSource.query(
      `UPDATE recipient SET sender_id = ? WHERE id = ?`,
      [FRANKLIN_ID, LENNY_ID],
    );
    console.log(`✅ Lenny (${LENNY_ID}) → Franklin (${FRANKLIN_ID})`);

    await dataSource.query(
      `UPDATE recipient SET sender_id = ? WHERE id = ?`,
      [JUAN_ID, MARIA_ID],
    );
    console.log(`✅ Maria (${MARIA_ID}) → Juan (${JUAN_ID})`);

    // Verificación: contar recipients sin sender_id
    const orphans = await dataSource.query(
      `SELECT COUNT(*) AS count FROM recipient WHERE sender_id IS NULL`,
    );

    if (orphans[0].count > 0) {
      console.warn(
        `⚠️  ATENCIÓN: Existen ${orphans[0].count} recipient(s) sin sender_id asignado.`,
      );
      console.warn('   Resuélvelos manualmente antes de cambiar nullable a false.');
      process.exit(1);
    }

    console.log('🎉 Seed completado. Todos los recipients tienen sender_id.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

runSeed();