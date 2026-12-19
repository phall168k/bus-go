import { 
    MigrationInterface, 
    QueryRunner, 
    Table 
} from 'typeorm';
import { commonFields } from '../common.fields';

export class OperatorMigration1797494640008 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: 'admin.operators',
            columns: [
                { 
                    name: 'id', 
                    type: 'integer', 
                    isPrimary: true, 
                    isGenerated: true, 
                },
                { 
                    name: 'code', 
                    type: 'varchar', 
                    length: '150', 
                    isUnique: true 
                },
                { 
                    name: 'name_en', 
                    type: 'varchar', 
                    length: '250', 
                    isNullable: false,
                },
                { 
                    name: 'name_kh', 
                    type: 'varchar', 
                    length: '250', 
                    isNullable: false,
                },
                {
                    name: 'phone',
                    type: 'varchar',
                    length: '30',
                    isNullable: false,
                },
                { 
                    name: 'email', 
                    type: 'varchar', 
                    length: '150', 
                    isNullable: true,
                },
                { 
                    name: 'address', 
                    type: 'varchar', 
                    length: '250', 
                    isNullable: true,
                },
                { 
                    name: 'logo', 
                    type: 'jsonb', 
                    isNullable: true,
                },
                { 
                    name: 'description', 
                    type: 'varchar', 
                    length: '250', 
                    isNullable: true,
                },
                { 
                    name: 'is_active', 
                    type: 'boolean', 
                    default: true,
                    isNullable: false, 
                },
                { 
                    name: 'created_by_id', 
                    type: 'integer',
                    isNullable: true, 
                },
                ...commonFields,
            ],
            foreignKeys: [
                {
                    columnNames: ['created_by_id'],
                    referencedColumnNames: ['id'],
                    referencedTableName: 'admin.users',
                    onUpdate: 'CASCADE',
                },
            ],            
        }), true);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('admin.operators', true);
    }
}
