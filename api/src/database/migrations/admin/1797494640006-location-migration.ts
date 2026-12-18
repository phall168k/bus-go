import { 
    MigrationInterface, 
    QueryRunner, 
    Table 
} from 'typeorm';
import { commonFields } from '../common.fields';

export class LocationMigration1797494640006 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: 'admin.locations',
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
                    isUnique: true 
                },
                { 
                    name: 'name_kh', 
                    type: 'varchar', 
                    length: '250', 
                    isUnique: true 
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
            foreignKeys: ['created_by_id'].map((name) => ({
                columnNames: [name], referencedColumnNames: ['id'],
                referencedTableName: 'admin.users', onUpdate: 'CASCADE',
            })),
        }), true);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('admin.locations', true);
    }
}
