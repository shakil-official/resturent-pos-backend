import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateRolePermissionsTable1761234767577 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: "role_permissions",
            columns: [
                { name: "id", type: "int", isPrimary: true, isGenerated: true, generationStrategy: "increment" },
                { name: "role_id", type: "int" },
                { name: "permission_id", type: "int" }
            ]
        }));

        await queryRunner.createForeignKeys("role_permissions", [
            new TableForeignKey({ columnNames: ["role_id"], referencedTableName: "roles", referencedColumnNames: ["id"], onDelete: "CASCADE" }),
            new TableForeignKey({ columnNames: ["permission_id"], referencedTableName: "permissions", referencedColumnNames: ["id"], onDelete: "CASCADE" })
        ]);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("role_permissions");
    }
}
