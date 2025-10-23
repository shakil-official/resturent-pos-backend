import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateMenuItemLabels1761234772581 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'menu_item_labels',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'menu_item_id', type: 'int' },
        { name: 'label_id', type: 'int' },
      ]
    }));

    await queryRunner.createForeignKeys('menu_item_labels', [
      new TableForeignKey({
        columnNames: ['menu_item_id'],
        referencedTableName: 'menu_items',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
      new TableForeignKey({
        columnNames: ['label_id'],
        referencedTableName: 'labels',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('menu_item_labels');
    // @ts-ignore
    table.foreignKeys.forEach(async fk => await queryRunner.dropForeignKey('menu_item_labels', fk));
    await queryRunner.dropTable('menu_item_labels');
  }
}
