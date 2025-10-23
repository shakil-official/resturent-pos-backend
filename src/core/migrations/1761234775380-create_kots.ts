import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateKots1761234775380 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'kots',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'name', type: 'varchar', length: '150' },
        { name: 'status', type: 'enum', enum: ['active','inactive'], default: `'active'` },
      ]
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('kots');
  }
}
