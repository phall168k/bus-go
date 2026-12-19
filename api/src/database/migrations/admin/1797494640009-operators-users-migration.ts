import { 
    MigrationInterface, 
    QueryRunner, 
    Table 
} from 'typeorm';

export class OperatorsUsersMigration1797494640009 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: 'admin.operators_users',
            columns: [
                { 
                    name: 'user_id', 
                    type: 'integer', 
                    isPrimary: true 
                },
                { 
                    name: 'operator_id', 
                    type: 'integer', 
                    isPrimary: true 
                },
            ],
            foreignKeys: [
                { 
                    columnNames: ['user_id'], 
                    referencedColumnNames: ['id'], 
                    referencedTableName: 'admin.users', 
                    onUpdate: 'CASCADE', 
                    onDelete: 'CASCADE' 
                },
                { 
                    columnNames: ['operator_id'], 
                    referencedColumnNames: ['id'], 
                    referencedTableName: 'admin.operators', 
                    onUpdate: 'CASCADE', 
                    onDelete: 'CASCADE' 
                },
            ],
        }), true);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('admin.operators_users', true);
    }
}
