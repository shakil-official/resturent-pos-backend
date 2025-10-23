import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateMenuVariants1761234768659 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'menu_variants',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'menu_item_id', type: 'int' },
        { name: 'name', type: 'varchar', length: '150' },
        { name: 'price', type: 'decimal', precision: 10, scale: 2 },
      ]
    }));

    await queryRunner.createForeignKey('menu_variants', new TableForeignKey({
      columnNames: ['menu_item_id'],
      referencedTableName: 'menu_items',
      referencedColumnNames: ['id'],
      onDelete: 'CASCADE',
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('menu_variants');
    // @ts-ignore
    const fk = table.foreignKeys.find(fk => fk.columnNames.indexOf('menu_item_id') !== -1);
    // @ts-ignore
    await queryRunner.dropForeignKey('menu_variants', fk);
    await queryRunner.dropTable('menu_variants');
  }
}
