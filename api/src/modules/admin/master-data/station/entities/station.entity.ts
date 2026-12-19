import { BaseEntity } from "@/database/entities/base.entity";
import { UserEntity } from "@/modules/admin/system/user/entities/user.entity";
import { 
    Column, 
    Entity, 
    JoinColumn, 
    ManyToOne, 
    PrimaryGeneratedColumn 
} from "typeorm";
import { LocationEntity } from "../../location/entities/location.entity";

@Entity({
    schema: 'admin',
    name: 'stations',
})
export class StationEntity extends BaseEntity {
    @PrimaryGeneratedColumn({
        name: 'id',
        type: 'integer',
    })
    id: number;

    @Column({
        name: 'location_id',
        type: 'integer',
        nullable: false,
    })
    locationId: number;

    @ManyToOne(() => LocationEntity, {
        nullable: true,
    })
    @JoinColumn({
        name: 'location_id',
    })
    location: LocationEntity;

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
        name: 'address',
        type: 'varchar',
        length: 250,
        nullable: true,
    })
    address: string;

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

    constructor(partial?: Partial<StationEntity>) {
        super();
        Object.assign(this, partial);
    }
}
