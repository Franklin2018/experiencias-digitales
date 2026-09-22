import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTitleAndDescriptionToContent1790079141939
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`content\` ADD \`title\` varchar(50) NULL`,
    );

    await queryRunner.query(
      `ALTER TABLE \`content\` ADD \`description\` varchar(550) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`content\` DROP COLUMN \`description\``,
    );

    await queryRunner.query(
      `ALTER TABLE \`content\` DROP COLUMN \`title\``,
    );
  }
}