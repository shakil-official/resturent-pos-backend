import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateCompaniesTable1761234770177 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: "companies",
            columns: [
                { name: "id", type: "int", isPrimary: true, isGenerated: true, generationStrategy: "increment" },
                { name: "name", type: "varchar", length: "150" },
                { name: "revenue", type: "decimal", precision: 12, scale: 2 },
                { name: "join_date", type: "date" },
                { name: "plan_id", type: "int" },
                { name: "status", type: "enum", enum: ["active","inactive"], default: "'active'" },
                { name: "created_at", type: "timestamp", default: "now()" },
                { name: "updated_at", type: "timestamp", default: "now()" }
            ]
        }));

        await queryRunner.createForeignKey("companies", new TableForeignKey({
            columnNames: ["plan_id"],
            referencedColumnNames: ["id"],
            referencedTableName: "plans",
            onDelete: "CASCADE"
        }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("companies");
    }
}
