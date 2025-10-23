import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateOrders1761234774444 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'orders',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'customer_id', type: 'int' },
        { name: 'discount', type: 'decimal', precision: 10, scale: 2 },
        { name: 'price', type: 'decimal', precision: 12, scale: 2 },
        { name: 'coupon_code', type: 'varchar', length: '255', isNullable: true },
        { name: 'order_date', type: 'timestamp', isNullable: true },
        { name: 'delivery_time', type: 'timestamp', isNullable: true },
        { name: 'order_status', type: 'varchar', length: '50', default: `'pending'` },
        { name: 'table_id', type: 'int', isNullable: true },
        { name: 'order_type', type: 'varchar', length: '50' },
      ]
    }));

    await queryRunner.createForeignKeys('orders', [
      new TableForeignKey({
        columnNames: ['customer_id'],
        referencedTableName: 'customers',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
      new TableForeignKey({
        columnNames: ['table_id'],
        referencedTableName: 'tables',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('orders');
    // @ts-ignore
    table.foreignKeys.forEach(async fk => await queryRunner.dropForeignKey('orders', fk));
    await queryRunner.dropTable('orders');
  }
}
