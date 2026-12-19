import { 
  Injectable, 
  NotFoundException 
} from '@nestjs/common';
import { CreateStationRequestDto } from './dto/create-station-request.dto';
import { UpdateStationRequestDto } from './dto/update-station-request.dto';
import { BasePaginationService } from '@/common/services/base-pagination.service';
import { StationEntity } from './entities/station.entity';
import { StationResponseDto } from './dto/station-response.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StationMapper } from './station.mapper';
import { handleError } from '@/common/utils/handle-error.util';
import { StationSelectOptionResponseDto } from './dto/station-select-option-response.dto';
import { RedisCacheKeys } from '@/redis/constants/redis-cache-keys.constants';
import { RedisService } from '@/redis/redis.service';

@Injectable()
export class StationService extends BasePaginationService<StationEntity, StationResponseDto> {
  protected SEARCHABLE_COLUMNS = [
    'nameEn', 
    'nameKh', 
    'createdBy.username', 
    'address',
  ];
  protected RELATIONSHIP_FIELDS = [
    'location',
    'createdBy',
  ];

  constructor(
    @InjectRepository(StationEntity)
    private readonly StationRepository: Repository<StationEntity>,
    private readonly redisService: RedisService,
  ) {
    super();
  }

  protected get repository(): Repository<StationEntity> {
    return this.StationRepository;
  }

  protected getMapperResponseEntityField(entity: StationEntity): Promise<StationResponseDto> {
    return StationMapper.toDto(entity);
  }

  public async create(dto: CreateStationRequestDto): Promise<StationResponseDto> {
    try {
      let entity = StationMapper.toCreateEntity(dto);
      entity = await this.StationRepository.save(entity);
      return StationMapper.toDto(entity);
    } catch (error) {
      handleError(error);
    }
  }

  public async findAllForSelectOptions(): Promise<StationSelectOptionResponseDto[]> {
    try {
      const cacheKey = RedisCacheKeys.STATION.SELECT;
      const cachedStations = await this.redisService.get<StationSelectOptionResponseDto[]>(cacheKey);
      if (cachedStations !== null) return cachedStations;
      const entities = await this.StationRepository.find();
      const mappedStations = await Promise.all(
        entities.map((entity) => StationMapper.toSelectOptionDto(entity)),
      );
      await this.redisService.set<StationSelectOptionResponseDto[]>(cacheKey, mappedStations);
      return mappedStations;
    } catch (error) {
      handleError(error);
    }
  }

  public async findOne(id: number): Promise<StationResponseDto> {
    try {
      const cacheKey = RedisCacheKeys.STATION.DETAIL(id);
      const cachedStation = await this.redisService.get<StationResponseDto>(cacheKey);
      if (cachedStation !== null) return cachedStation;
      const entity = await this.StationRepository.findOne({
        where: { id },
        relations: {
          createdBy: true,
          location: true,
        },
      });
      if (!entity) throw new NotFoundException('Station not found');
      const mappedStation = await StationMapper.toDto(entity);
      await this.redisService.set<StationResponseDto>(cacheKey, mappedStation);
      return mappedStation;
    } catch (error) {
      handleError(error);
    }
  }

  public async update(id: number, dto: UpdateStationRequestDto): Promise<StationResponseDto> {
    try {
      let entity = await this.StationRepository.findOneBy({ id });
      if (!entity) throw new NotFoundException('Station not found');
      entity = StationMapper.toUpdateEntity(entity, dto);
      entity = await this.StationRepository.save(entity);
      await this.redisService.del(RedisCacheKeys.STATION.DETAIL(id));
      return StationMapper.toDto(entity);
    } catch (error) {
      handleError(error);
    }
  }

  public async remove(id: number): Promise<void> {
    try {
      const entity = await this.StationRepository.findOneBy({ id });
      if (!entity) throw new NotFoundException('Station not found');
      await this.StationRepository.softDelete(id);
      await this.redisService.del(RedisCacheKeys.STATION.DETAIL(id));
    } catch (error) {
      handleError(error);
    }
  }
}
