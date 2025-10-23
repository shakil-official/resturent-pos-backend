import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateUsersTable1740598711225 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: "users",
            columns: [
                { name: "id", type: "uuid", isPrimary: true, isGenerated: true, generationStrategy: "increment", default: 'gen_random_uuid()' },
                { name: "name", type: "varchar", length: "150" },
                { name: "email", type: "varchar", length: "150", isUnique: true },
                { name: "phone", type: "varchar", length: "50" },
                { name: "password_hash", type: "varchar", length: "255" },
                { name: "status", type: "enum", enum: ["active","inactive"], default: "'active'" },
                { name: "created_at", type: "timestamp", default: "now()" },
                { name: "updated_at", type: "timestamp", default: "now()" }
            ]
        }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("users");
    }
}
