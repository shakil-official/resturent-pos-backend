import { MigrationInterface, QueryRunner, TableIndex } from 'typeorm';

export class AddIndexInUserTableForEmail1744309910372
  implements MigrationInterface
{
  name = 'AddIndexInUserTableForEmail1744309910372';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createIndex(
      'users',
      new TableIndex({
        name: 'IDX_USERS_EMAIL',
        columnNames: ['email'],
        isUnique: true, // Since email should be unique
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('users', 'IDX_USERS_EMAIL');
  }
}
