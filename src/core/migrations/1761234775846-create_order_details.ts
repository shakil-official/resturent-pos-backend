import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateOrderDetails1761234775846 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'order_details',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'order_id', type: 'int' },
        { name: 'category_id', type: 'int' },
        { name: 'menu_item_id', type: 'int' },
        { name: 'price', type: 'decimal', precision: 10, scale: 2 },
        { name: 'variants', type: 'json', isNullable: true },
      ]
    }));

    await queryRunner.createForeignKeys('order_details', [
      new TableForeignKey({
        columnNames: ['order_id'],
        referencedTableName: 'orders',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
      new TableForeignKey({
        columnNames: ['category_id'],
        referencedTableName: 'categories',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
      new TableForeignKey({
        columnNames: ['menu_item_id'],
        referencedTableName: 'menu_items',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('order_details');
    // @ts-ignore
    table.foreignKeys.forEach(async fk => await queryRunner.dropForeignKey('order_details', fk));
    await queryRunner.dropTable('order_details');
  }
}
