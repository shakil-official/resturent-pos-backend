import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateMenuItems1761234768650 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'menu_items',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'name', type: 'varchar', length: '150' },
        { name: 'description', type: 'varchar', length: '255', isNullable: true },
        { name: 'price', type: 'decimal', precision: 10, scale: 2 },
        { name: 'category_id', type: 'int' },
        { name: 'status', type: 'enum', enum: ['active','inactive'], default: `'active'` },
      ]
    }));

    await queryRunner.createForeignKey('menu_items', new TableForeignKey({
      columnNames: ['category_id'],
      referencedTableName: 'categories',
      referencedColumnNames: ['id'],
      onDelete: 'CASCADE',
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('menu_items');
    // @ts-ignore
    const fk = table.foreignKeys.find(fk => fk.columnNames.indexOf('category_id') !== -1);
    // @ts-ignore
    await queryRunner.dropForeignKey('menu_items', fk);
    await queryRunner.dropTable('menu_items');
  }
}
