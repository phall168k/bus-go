import { 
  Injectable, 
  NotFoundException 
} from '@nestjs/common';
import { CreateLocationRequestDto } from './dto/create-location-request.dto';
import { UpdateLocationRequestDto } from './dto/update-location-request.dto';
import { BasePaginationService } from '@/common/services/base-pagination.service';
import { LocationEntity } from './entities/location.entity';
import { LocationResponseDto } from './dto/location-response.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LocationMapper } from './location.mapper';
import { handleError } from '@/common/utils/handle-error.util';
import { LocationSelectOptionResponseDto } from './dto/location-select-option-response.dto';
import { RedisCacheKeys } from '@/redis/constants/redis-cache-keys.constants';
import { RedisService } from '@/redis/redis.service';

@Injectable()
export class LocationService extends BasePaginationService<LocationEntity, LocationResponseDto> {
  protected SEARCHABLE_COLUMNS = [
    'nameEn', 
    'nameKh', 
    'createdBy.username', 
  ];
  protected RELATIONSHIP_FIELDS = [
    'createdBy'
  ];

  constructor(
    @InjectRepository(LocationEntity)
    private readonly locationRepository: Repository<LocationEntity>,
    private readonly redisService: RedisService,
  ) {
    super();
  }

  protected get repository(): Repository<LocationEntity> {
    return this.locationRepository;
  }

  protected getMapperResponseEntityField(entity: LocationEntity): Promise<LocationResponseDto> {
    return LocationMapper.toDto(entity);
  }

  public async create(dto: CreateLocationRequestDto): Promise<LocationResponseDto> {
    try {
      let entity = LocationMapper.toCreateEntity(dto);
      entity = await this.locationRepository.save(entity);
      return LocationMapper.toDto(entity);
    } catch (error) {
      handleError(error);
    }
  }

  public async findAllForSelectOptions(): Promise<LocationSelectOptionResponseDto[]> {
    try {
      const cacheKey = RedisCacheKeys.LOCATION.SELECT;
      const cachedLocations = await this.redisService.get<LocationSelectOptionResponseDto[]>(cacheKey);
      if (cachedLocations !== null) return cachedLocations;
      const entities = await this.locationRepository.find();
      const mappedLocations = await Promise.all(
        entities.map((entity) => LocationMapper.toSelectOptionDto(entity)),
      );
      await this.redisService.set<LocationSelectOptionResponseDto[]>(cacheKey, mappedLocations);
      return mappedLocations;
    } catch (error) {
      handleError(error);
    }
  }

  public async findOne(id: number): Promise<LocationResponseDto> {
    try {
      const cacheKey = RedisCacheKeys.LOCATION.DETAIL(id);
      const cachedLocation = await this.redisService.get<LocationResponseDto>(cacheKey);
      if (cachedLocation !== null) return cachedLocation;
      const entity = await this.locationRepository.findOne({
        where: { id },
        relations: {
          createdBy: true,
        },
      });
      if (!entity) throw new NotFoundException('Location not found');
      const mappedLocation = await LocationMapper.toDto(entity);
      await this.redisService.set<LocationResponseDto>(cacheKey, mappedLocation);
      return mappedLocation;
    } catch (error) {
      handleError(error);
    }
  }

  public async update(id: number, dto: UpdateLocationRequestDto): Promise<LocationResponseDto> {
    try {
      let entity = await this.locationRepository.findOneBy({ id });
      if (!entity) throw new NotFoundException('Location not found');
      entity = LocationMapper.toUpdateEntity(entity, dto);
      entity = await this.locationRepository.save(entity);
      await this.redisService.del(RedisCacheKeys.LOCATION.DETAIL(id));
      return LocationMapper.toDto(entity);
    } catch (error) {
      handleError(error);
    }
  }

  public async remove(id: number): Promise<void> {
    try {
      const entity = await this.locationRepository.findOneBy({ id });
      if (!entity) throw new NotFoundException('Location not found');
      await this.locationRepository.softDelete(id);
      await this.redisService.del(RedisCacheKeys.LOCATION.DETAIL(id));
    } catch (error) {
      handleError(error);
    }
  }
}
