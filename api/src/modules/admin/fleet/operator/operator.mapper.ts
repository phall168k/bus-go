import { UserMapper } from "../../system/user/user.mapper";
import { CreateOperatorRequestDto } from "./dto/create-operator-request.dto";
import { OperatorResponseDto } from "./dto/operator-response.dto";
import { OperatorSelectOptionResponseDto } from "./dto/operator-select-option-response.dto";
import { UpdateOperatorRequestDto } from "./dto/update-operator-request.dto";
import { OperatorEntity } from "./entities/operator.entity";

export class OperatorMapper {
    public static async toDto(entity: OperatorEntity): Promise<OperatorResponseDto> {
        const dto = new OperatorResponseDto();

        dto.id = entity.id;
        dto.code = entity.code;
        dto.nameEn = entity.nameEn;
        dto.nameKh = entity.nameKh;
        dto.phone = entity.phone;
        dto.email = entity.email;
        dto.address = entity.address;
        dto.logo = entity.logo;
        dto.description = entity.description;
        dto.isActive = entity.isActive;
        dto.createdById = entity.createdById;
        dto.createdAt = entity.createdAt;
        dto.updatedAt = entity.updatedAt;
        dto.deletedAt = entity.deletedAt;

        if (entity.createdBy) {
            dto.createdBy = await UserMapper.toDto(entity.createdBy);
        }

        return dto;
    }

    public static async toSelectOptionDto(entity: OperatorEntity): Promise<OperatorSelectOptionResponseDto> {
        const dto = new OperatorSelectOptionResponseDto();

        dto.id = entity.id;
        dto.nameEn = entity.nameEn;
        dto.nameKh = entity.nameKh;

        return dto;
    }

    public static toCreateEntity(dto: CreateOperatorRequestDto): OperatorEntity {
        const entity = new OperatorEntity();

        entity.code = dto.code;
        entity.nameEn = dto.nameEn;
        entity.nameKh = dto.nameKh;
        entity.phone = dto.phone;
        entity.email = dto.email;
        entity.address = dto.address;
        entity.logo = dto.logo;
        entity.description = dto.description;
        entity.isActive = dto.isActive;
        entity.createdById = dto.createdById;

        return entity;
    }

    public static toUpdateEntity(entity: OperatorEntity, dto: UpdateOperatorRequestDto): OperatorEntity {
        entity.code = dto.code;
        entity.nameEn = dto.nameEn;
        entity.nameKh = dto.nameKh;
        entity.phone = dto.phone;
        entity.email = dto.email;
        entity.address = dto.address;
        entity.logo = dto.logo;
        entity.description = dto.description;
        entity.isActive = dto.isActive;

        return entity;
    }
}