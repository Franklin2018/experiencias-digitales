import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1788298631195 implements MigrationInterface {
    name = 'InitialSchema1788298631195'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`message\` (\`id\` varchar(36) NOT NULL, \`title\` varchar(300) NULL, \`text\` text NOT NULL, \`type\` enum ('introduction', 'general') NOT NULL DEFAULT 'introduction', \`content_id\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, UNIQUE INDEX \`REL_afbfc5756fa92891ddda054496\` (\`content_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`answer_option\` (\`id\` varchar(36) NOT NULL, \`text\` text NOT NULL, \`isCorrect\` tinyint NOT NULL DEFAULT 0, \`order\` int NOT NULL DEFAULT '0', \`question_id\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`question\` (\`id\` varchar(36) NOT NULL, \`statement\` text NOT NULL, \`order\` int NOT NULL DEFAULT '0', \`challenge_id\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`challenge\` (\`id\` varchar(36) NOT NULL, \`type\` enum ('questions', 'condition') NOT NULL DEFAULT 'questions', \`description\` text NULL, \`content_id\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, UNIQUE INDEX \`REL_0313aba90d82e2051da42e9b19\` (\`content_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`task\` (\`id\` varchar(36) NOT NULL, \`context\` text NOT NULL, \`status\` enum ('pending', 'accepted') NOT NULL DEFAULT 'pending', \`acceptedAt\` timestamp NULL, \`content_id\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, UNIQUE INDEX \`REL_89d8b324e1f18b22322cf8fc98\` (\`content_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`file\` (\`id\` varchar(36) NOT NULL, \`originalName\` varchar(255) NOT NULL, \`physicalName\` varchar(255) NOT NULL, \`type\` enum ('image', 'video', 'audio', 'document') NOT NULL DEFAULT 'image', \`format\` varchar(50) NOT NULL, \`size\` bigint NOT NULL, \`url\` text NOT NULL, \`order\` int NOT NULL DEFAULT '0', \`contentId\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, \`content_id\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`content\` (\`id\` varchar(36) NOT NULL, \`name\` varchar(200) NOT NULL, \`type\` enum ('letter', 'video', 'recognition', 'time_capsule') NOT NULL DEFAULT 'letter', \`order\` int NOT NULL DEFAULT '0', \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, \`experience_id\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`notification\` (\`id\` varchar(36) NOT NULL, \`eventSource\` varchar(100) NOT NULL, \`channel\` enum ('push', 'email', 'whatsapp') NOT NULL DEFAULT 'push', \`status\` enum ('pending', 'sent', 'failed') NOT NULL DEFAULT 'pending', \`message\` text NOT NULL, \`isRead\` tinyint NOT NULL DEFAULT 0, \`sender_id\` varchar(255) NOT NULL, \`contentId\` varchar(255) NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, \`experience_id\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`recipient\` (\`id\` varchar(36) NOT NULL, \`name\` varchar(200) NOT NULL, \`email\` varchar(255) NULL, \`phone\` varchar(50) NULL, \`birthday\` date NULL, \`sender_id\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`experience_recipient\` (\`id\` varchar(36) NOT NULL, \`experience_id\` varchar(255) NOT NULL, \`recipient_id\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`qr_code\` (\`id\` varchar(36) NOT NULL, \`imageUrl\` varchar(500) NOT NULL, \`publicId\` varchar(255) NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, \`experience_id\` varchar(36) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`experience\` (\`id\` varchar(36) NOT NULL, \`name\` varchar(200) NOT NULL, \`slug\` varchar(300) NOT NULL, \`description\` text NULL, \`eventDate\` date NULL, \`status\` enum ('draft', 'ready', 'open', 'finished') NOT NULL DEFAULT 'draft', \`sender_id\` varchar(255) NOT NULL, \`ogImageUrl\` varchar(500) NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, UNIQUE INDEX \`IDX_46ee360a356c8dbd9a10176117\` (\`slug\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`sender\` (\`id\` varchar(36) NOT NULL, \`name\` varchar(200) NOT NULL, \`email\` varchar(255) NOT NULL, \`phone\` varchar(50) NULL, \`whatsappNumber\` varchar(500) NULL, \`passwordHash\` varchar(255) NOT NULL, \`role\` enum ('sender', 'admin') NOT NULL DEFAULT 'sender', \`status\` enum ('pending', 'active', 'blocked') NOT NULL DEFAULT 'pending', \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, UNIQUE INDEX \`IDX_3174a941ddb123f45a22e122f8\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`shared_publication\` (\`id\` varchar(36) NOT NULL, \`shareSlug\` varchar(300) NOT NULL, \`experience_id\` varchar(255) NOT NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` timestamp(6) NULL, UNIQUE INDEX \`IDX_a7b70a584837934572aa92a0ee\` (\`shareSlug\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`refresh_token\` (\`id\` varchar(36) NOT NULL, \`sender_id\` varchar(255) NOT NULL, \`token_hash\` varchar(255) NOT NULL, \`expires_at\` timestamp NOT NULL, \`revoked_at\` timestamp NULL, \`user_agent\` varchar(500) NULL, \`ip_address\` varchar(45) NULL, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`shared_publication_content\` (\`shared_publication_id\` varchar(36) NOT NULL, \`content_id\` varchar(36) NOT NULL, INDEX \`IDX_bafc1d6bd8dc95906934d2b162\` (\`shared_publication_id\`), INDEX \`IDX_763f2b8b5f596c056d39291323\` (\`content_id\`), PRIMARY KEY (\`shared_publication_id\`, \`content_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`message\` ADD CONSTRAINT \`FK_afbfc5756fa92891ddda0544967\` FOREIGN KEY (\`content_id\`) REFERENCES \`content\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`answer_option\` ADD CONSTRAINT \`FK_c8ff81963b1cf29c3e4188e5ba4\` FOREIGN KEY (\`question_id\`) REFERENCES \`question\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`question\` ADD CONSTRAINT \`FK_766396453e320ea54af1e5ab351\` FOREIGN KEY (\`challenge_id\`) REFERENCES \`challenge\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`challenge\` ADD CONSTRAINT \`FK_0313aba90d82e2051da42e9b193\` FOREIGN KEY (\`content_id\`) REFERENCES \`content\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`task\` ADD CONSTRAINT \`FK_89d8b324e1f18b22322cf8fc987\` FOREIGN KEY (\`content_id\`) REFERENCES \`content\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`file\` ADD CONSTRAINT \`FK_1b2ed36a4dfc8cc54a8a0e5fb4b\` FOREIGN KEY (\`content_id\`) REFERENCES \`content\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`content\` ADD CONSTRAINT \`FK_49fd0f457f3f79c230cc512be2d\` FOREIGN KEY (\`experience_id\`) REFERENCES \`experience\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`notification\` ADD CONSTRAINT \`FK_3d046a90e3284ff57df93198f23\` FOREIGN KEY (\`experience_id\`) REFERENCES \`experience\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`notification\` ADD CONSTRAINT \`FK_56023c91b76b36125acd4dcd9c5\` FOREIGN KEY (\`sender_id\`) REFERENCES \`sender\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`recipient\` ADD CONSTRAINT \`FK_0ddef9bf22d7755748b5b08eef6\` FOREIGN KEY (\`sender_id\`) REFERENCES \`sender\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`experience_recipient\` ADD CONSTRAINT \`FK_fee8cf6567f4953e3e18bfc8a2a\` FOREIGN KEY (\`experience_id\`) REFERENCES \`experience\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`experience_recipient\` ADD CONSTRAINT \`FK_0a98e64e87a2d9aa237f1d6cc77\` FOREIGN KEY (\`recipient_id\`) REFERENCES \`recipient\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`qr_code\` ADD CONSTRAINT \`FK_2b3254739cc54ad4447b660f33e\` FOREIGN KEY (\`experience_id\`) REFERENCES \`experience\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`experience\` ADD CONSTRAINT \`FK_18f2a24587863aa350ef6b9fa56\` FOREIGN KEY (\`sender_id\`) REFERENCES \`sender\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`shared_publication\` ADD CONSTRAINT \`FK_8d414a12c4081a82cbfe1b294a2\` FOREIGN KEY (\`experience_id\`) REFERENCES \`experience\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`refresh_token\` ADD CONSTRAINT \`FK_3ff8f154618e0b731333d22e0af\` FOREIGN KEY (\`sender_id\`) REFERENCES \`sender\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`shared_publication_content\` ADD CONSTRAINT \`FK_bafc1d6bd8dc95906934d2b1620\` FOREIGN KEY (\`shared_publication_id\`) REFERENCES \`shared_publication\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`shared_publication_content\` ADD CONSTRAINT \`FK_763f2b8b5f596c056d39291323e\` FOREIGN KEY (\`content_id\`) REFERENCES \`content\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`shared_publication_content\` DROP FOREIGN KEY \`FK_763f2b8b5f596c056d39291323e\``);
        await queryRunner.query(`ALTER TABLE \`shared_publication_content\` DROP FOREIGN KEY \`FK_bafc1d6bd8dc95906934d2b1620\``);
        await queryRunner.query(`ALTER TABLE \`refresh_token\` DROP FOREIGN KEY \`FK_3ff8f154618e0b731333d22e0af\``);
        await queryRunner.query(`ALTER TABLE \`shared_publication\` DROP FOREIGN KEY \`FK_8d414a12c4081a82cbfe1b294a2\``);
        await queryRunner.query(`ALTER TABLE \`experience\` DROP FOREIGN KEY \`FK_18f2a24587863aa350ef6b9fa56\``);
        await queryRunner.query(`ALTER TABLE \`qr_code\` DROP FOREIGN KEY \`FK_2b3254739cc54ad4447b660f33e\``);
        await queryRunner.query(`ALTER TABLE \`experience_recipient\` DROP FOREIGN KEY \`FK_0a98e64e87a2d9aa237f1d6cc77\``);
        await queryRunner.query(`ALTER TABLE \`experience_recipient\` DROP FOREIGN KEY \`FK_fee8cf6567f4953e3e18bfc8a2a\``);
        await queryRunner.query(`ALTER TABLE \`recipient\` DROP FOREIGN KEY \`FK_0ddef9bf22d7755748b5b08eef6\``);
        await queryRunner.query(`ALTER TABLE \`notification\` DROP FOREIGN KEY \`FK_56023c91b76b36125acd4dcd9c5\``);
        await queryRunner.query(`ALTER TABLE \`notification\` DROP FOREIGN KEY \`FK_3d046a90e3284ff57df93198f23\``);
        await queryRunner.query(`ALTER TABLE \`content\` DROP FOREIGN KEY \`FK_49fd0f457f3f79c230cc512be2d\``);
        await queryRunner.query(`ALTER TABLE \`file\` DROP FOREIGN KEY \`FK_1b2ed36a4dfc8cc54a8a0e5fb4b\``);
        await queryRunner.query(`ALTER TABLE \`task\` DROP FOREIGN KEY \`FK_89d8b324e1f18b22322cf8fc987\``);
        await queryRunner.query(`ALTER TABLE \`challenge\` DROP FOREIGN KEY \`FK_0313aba90d82e2051da42e9b193\``);
        await queryRunner.query(`ALTER TABLE \`question\` DROP FOREIGN KEY \`FK_766396453e320ea54af1e5ab351\``);
        await queryRunner.query(`ALTER TABLE \`answer_option\` DROP FOREIGN KEY \`FK_c8ff81963b1cf29c3e4188e5ba4\``);
        await queryRunner.query(`ALTER TABLE \`message\` DROP FOREIGN KEY \`FK_afbfc5756fa92891ddda0544967\``);
        await queryRunner.query(`DROP INDEX \`IDX_763f2b8b5f596c056d39291323\` ON \`shared_publication_content\``);
        await queryRunner.query(`DROP INDEX \`IDX_bafc1d6bd8dc95906934d2b162\` ON \`shared_publication_content\``);
        await queryRunner.query(`DROP TABLE \`shared_publication_content\``);
        await queryRunner.query(`DROP TABLE \`refresh_token\``);
        await queryRunner.query(`DROP INDEX \`IDX_a7b70a584837934572aa92a0ee\` ON \`shared_publication\``);
        await queryRunner.query(`DROP TABLE \`shared_publication\``);
        await queryRunner.query(`DROP INDEX \`IDX_3174a941ddb123f45a22e122f8\` ON \`sender\``);
        await queryRunner.query(`DROP TABLE \`sender\``);
        await queryRunner.query(`DROP INDEX \`IDX_46ee360a356c8dbd9a10176117\` ON \`experience\``);
        await queryRunner.query(`DROP TABLE \`experience\``);
        await queryRunner.query(`DROP TABLE \`qr_code\``);
        await queryRunner.query(`DROP TABLE \`experience_recipient\``);
        await queryRunner.query(`DROP TABLE \`recipient\``);
        await queryRunner.query(`DROP TABLE \`notification\``);
        await queryRunner.query(`DROP TABLE \`content\``);
        await queryRunner.query(`DROP TABLE \`file\``);
        await queryRunner.query(`DROP INDEX \`REL_89d8b324e1f18b22322cf8fc98\` ON \`task\``);
        await queryRunner.query(`DROP TABLE \`task\``);
        await queryRunner.query(`DROP INDEX \`REL_0313aba90d82e2051da42e9b19\` ON \`challenge\``);
        await queryRunner.query(`DROP TABLE \`challenge\``);
        await queryRunner.query(`DROP TABLE \`question\``);
        await queryRunner.query(`DROP TABLE \`answer_option\``);
        await queryRunner.query(`DROP INDEX \`REL_afbfc5756fa92891ddda054496\` ON \`message\``);
        await queryRunner.query(`DROP TABLE \`message\``);
    }

}
