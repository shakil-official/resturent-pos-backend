import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreatePlansTable1761234770173 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: "plans",
            columns: [
                { name: "id", type: "int", isPrimary: true, isGenerated: true, generationStrategy: "increment" },
                { name: "name", type: "varchar", length: "150" },
                { name: "price", type: "decimal", precision: 10, scale: 2 },
                { name: "features", type: "text", isNullable: true },
                { name: "status", type: "enum", enum: ["active","inactive"], default: "'active'" },
                { name: "created_at", type: "timestamp", default: "now()" },
                { name: "updated_at", type: "timestamp", default: "now()" }
            ]
        }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("plans");
    }
}
