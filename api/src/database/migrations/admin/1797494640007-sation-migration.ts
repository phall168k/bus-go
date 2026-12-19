import { 
    MigrationInterface, 
    QueryRunner, 
    Table 
} from 'typeorm';
import { commonFields } from '../common.fields';

export class SationMigration1797494640007 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: 'admin.stations',
            columns: [
                { 
                    name: 'id', 
                    type: 'integer', 
                    isPrimary: true, 
                    isGenerated: true, 
                },
                {
                    name: 'location_id',
                    type: 'integer',
                    isNullable: false,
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
                    name: 'address', 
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
                    columnNames: ['location_id'],
                    referencedColumnNames: ['id'],
                    referencedTableName: 'admin.locations',
                    onUpdate: 'CASCADE',
                },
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
        await queryRunner.dropTable('admin.locations', true);
    }
}
