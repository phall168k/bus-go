import { UserMapper } from "../../system/user/user.mapper";
import { LocationMapper } from "../location/location.mapper";
import { CreateStationRequestDto } from "./dto/create-station-request.dto";
import { StationResponseDto } from "./dto/station-response.dto";
import { StationSelectOptionResponseDto } from "./dto/station-select-option-response.dto";
import { UpdateStationRequestDto } from "./dto/update-station-request.dto";
import { StationEntity } from "./entities/station.entity";

export class StationMapper {
    public static async toDto(entity: StationEntity): Promise<StationResponseDto> {
        const dto = new StationResponseDto();

        dto.id = entity.id;
        dto.code = entity.code;
        dto.locationId = entity.locationId;
        dto.nameEn = entity.nameEn;
        dto.nameKh = entity.nameKh;
        dto.address = entity.address;
        dto.isActive = entity.isActive;
        dto.createdById = entity.createdById;
        dto.createdAt = entity.createdAt;
        dto.updatedAt = entity.updatedAt;
        dto.deletedAt = entity.deletedAt;

        if (entity.location) {
            dto.location = await LocationMapper.toDto(entity.location);
        }

        if (entity.createdBy) {
            dto.createdBy = await UserMapper.toDto(entity.createdBy);
        }

        return dto;
    }

    public static async toSelectOptionDto(entity: StationEntity): Promise<StationSelectOptionResponseDto> {
        const dto = new StationSelectOptionResponseDto();

        dto.id = entity.id;
        dto.nameEn = entity.nameEn;
        dto.nameKh = entity.nameKh;

        return dto;
    }

    public static toCreateEntity(dto: CreateStationRequestDto): StationEntity {
        const entity = new StationEntity();

        entity.code = dto.code;
        entity.locationId = dto.locationId;
        entity.nameEn = dto.nameEn;
        entity.nameKh = dto.nameKh;
        entity.address = dto.address;
        entity.isActive = dto.isActive;
        entity.createdById = dto.createdById;

        return entity;
    }

    public static toUpdateEntity(entity: StationEntity, dto: UpdateStationRequestDto): StationEntity {
        entity.code = dto.code;
        entity.locationId = dto.locationId;
        entity.nameEn = dto.nameEn;
        entity.nameKh = dto.nameKh;
        entity.address = dto.address;
        entity.isActive = dto.isActive;

        return entity;
    }
}