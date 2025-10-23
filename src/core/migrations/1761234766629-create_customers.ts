import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateCustomers1761234766629 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'customers',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'name', type: 'varchar', length: '150' },
        { name: 'phone', type: 'varchar', length: '50', isNullable: true },
        { name: 'email', type: 'varchar', length: '255', isNullable: true },
        { name: 'address', type: 'varchar', length: '255', isNullable: true },
        { name: 'created_at', type: 'timestamp', default: 'now()' },
        { name: 'updated_at', type: 'timestamp', default: 'now()' },
      ]
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('customers');
  }
}
