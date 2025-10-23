import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateTables1761234767110 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'tables',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'name', type: 'varchar', length: '50' },
        { name: 'seats', type: 'int' },
        { name: 'shape', type: 'varchar', length: '50' },
        { name: 'width', type: 'int' },
        { name: 'height', type: 'int' },
        { name: 'floor_id', type: 'int' },
        { name: 'x_position', type: 'int' },
        { name: 'y_position', type: 'int' },
      ]
    }));

    await queryRunner.createForeignKey('tables', new TableForeignKey({
      columnNames: ['floor_id'],
      referencedTableName: 'floors',
      referencedColumnNames: ['id'],
      onDelete: 'CASCADE',
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('tables');
    // @ts-ignore
    const fk = table.foreignKeys.find(fk => fk.columnNames.indexOf('floor_id') !== -1);
    // @ts-ignore
    await queryRunner.dropForeignKey('tables', fk);
    await queryRunner.dropTable('tables');
  }
}
