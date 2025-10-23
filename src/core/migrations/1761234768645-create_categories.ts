import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateCategories1761234768645 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'categories',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'name', type: 'varchar', length: '150' },
        { name: 'description', type: 'varchar', length: '255', isNullable: true },
        { name: 'status', type: 'enum', enum: ['active','inactive'], default: `'active'` },
      ]
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('categories');
  }
}
