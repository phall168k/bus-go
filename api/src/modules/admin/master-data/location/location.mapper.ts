import { UserMapper } from "../../system/user/user.mapper";
import { CreateLocationRequestDto } from "./dto/create-location-request.dto";
import { LocationResponseDto } from "./dto/location-response.dto";
import { LocationSelectOptionResponseDto } from "./dto/location-select-option-response.dto";
import { UpdateLocationRequestDto } from "./dto/update-location-request.dto";
import { LocationEntity } from "./entities/location.entity";

export class LocationMapper {
    public static async toDto(entity: LocationEntity): Promise<LocationResponseDto> {
        const dto = new LocationResponseDto();

        dto.id = entity.id;
        dto.code = entity.code;
        dto.nameEn = entity.nameEn;
        dto.nameKh = entity.nameKh;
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

    public static async toSelectOptionDto(entity: LocationEntity): Promise<LocationSelectOptionResponseDto> {
        const dto = new LocationSelectOptionResponseDto();

        dto.id = entity.id;
        dto.nameEn = entity.nameEn;
        dto.nameKh = entity.nameKh;

        return dto;
    }

    public static toCreateEntity(dto: CreateLocationRequestDto): LocationEntity {
        const entity = new LocationEntity();

        entity.code = dto.code;
        entity.nameEn = dto.nameEn;
        entity.nameKh = dto.nameKh;
        entity.isActive = dto.isActive;
        entity.createdById = dto.createdById;

        return entity;
    }

    public static toUpdateEntity(entity: LocationEntity, dto: UpdateLocationRequestDto): LocationEntity {
        entity.code = dto.code;
        entity.nameEn = dto.nameEn;
        entity.nameKh = dto.nameKh;
        entity.isActive = dto.isActive;

        return entity;
    }
}