import { AttachmentDto } from "@/common/dto/attachment.dto";
import { BaseEntity } from "@/database/entities/base.entity";
import { UserEntity } from "@/modules/admin/system/user/entities/user.entity";
import { 
    Column, 
    Entity, 
    JoinColumn, 

    ManyToMany, 

    ManyToOne, 
    PrimaryGeneratedColumn 
} from "typeorm";

@Entity({
    schema: 'admin',
    name: 'operators',
})
export class OperatorEntity extends BaseEntity {
    @PrimaryGeneratedColumn({
        name: 'id',
        type: 'integer',
    })
    id: number;

    @Column({
        name: 'code',
        type: 'varchar',
        length: 20,
        unique: true,
        nullable: false,
    })
    code: string;

    @Column({
        name: 'name_en',
        type: 'varchar',
        length: 150,
        nullable: false,
    })
    nameEn: string;

    @Column({
        name: 'name_kh',
        type: 'varchar',
        length: 150,
        nullable: false,
    })
    nameKh: string;

    @Column({
        name: 'phone',
        type: 'varchar',
        length: 30,
        nullable: false,
    })
    phone: string;

    @Column({
        name: 'email',
        type: 'varchar',
        length: 150,
        nullable: true,
    })
    email: string;

    @Column({
        name: 'address',
        type: 'varchar',
        length: 250,
        nullable: true,
    })
    address: string;

    @Column({
        name: 'logo',
        type: 'jsonb',
        nullable: true,
    })
    logo: AttachmentDto;

    @Column({
        name: 'description',
        type: 'varchar',
        length: 250,
        nullable: true,
    })
    description: string;

    @Column({
        name: 'is_active',
        type: 'boolean',
        default: true,
    })
    isActive: boolean;

    @Column({
        name: 'created_by_id',
        type: 'integer',
        nullable: true,
    })
    createdById: number;

    @ManyToOne(() => UserEntity, {
        cascade: true,
        nullable: true,
    })
    @JoinColumn({
        name: 'created_by_id',
    })
    createdBy: UserEntity;

    @ManyToMany(() => UserEntity, (user) => user.operators, {
        cascade: false,
        lazy: true,
    })
    users: Promise<UserEntity[]>;

    constructor(partial?: Partial<OperatorEntity>) {
        super();
        Object.assign(this, partial);
    }
}
