import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateCoupons1761234770643 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: 'coupons',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'code', type: 'varchar', length: '50' },
        { name: 'discount_price', type: 'decimal', precision: 10, scale: 2 },
      ]
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('coupons');
  }
}
