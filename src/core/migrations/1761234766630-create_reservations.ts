import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateReservations1761234766630 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'reservations',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'customer_id', type: 'int' },
        { name: 'party_size', type: 'int' },
        { name: 'date_time', type: 'timestamp' },
        { name: 'duration', type: 'int' },
        { name: 'notes', type: 'varchar', length: '255', isNullable: true },
      ]
    }));

    await queryRunner.createForeignKey('reservations', new TableForeignKey({
      columnNames: ['customer_id'],
      referencedTableName: 'customers',
      referencedColumnNames: ['id'],
      onDelete: 'CASCADE',
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('reservations');
    // @ts-ignore
    const fk = table.foreignKeys.find(fk => fk.columnNames.indexOf('customer_id') !== -1);
    // @ts-ignore
    await queryRunner.dropForeignKey('reservations', fk);
    await queryRunner.dropTable('reservations');
  }
}
