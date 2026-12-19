import { 
  Injectable, 
  NotFoundException 
} from '@nestjs/common';
import { CreateOperatorRequestDto } from './dto/create-operator-request.dto';
import { UpdateOperatorRequestDto } from './dto/update-operator-request.dto';
import { BasePaginationService } from '@/common/services/base-pagination.service';
import { OperatorEntity } from './entities/operator.entity';
import { OperatorResponseDto } from './dto/operator-response.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OperatorMapper } from './operator.mapper';
import { handleError } from '@/common/utils/handle-error.util';
import { OperatorSelectOptionResponseDto } from './dto/operator-select-option-response.dto';
import { RedisCacheKeys } from '@/redis/constants/redis-cache-keys.constants';
import { RedisService } from '@/redis/redis.service';

@Injectable()
export class OperatorService extends BasePaginationService<OperatorEntity, OperatorResponseDto> {
  protected SEARCHABLE_COLUMNS = [
    'code', 
    'nameEn', 
    'nameKh', 
    'phone', 
    'email', 
    'address',  
    'createdBy.username', 
    'address',
  ];
  protected RELATIONSHIP_FIELDS = [
    'createdBy',
  ];

  constructor(
    @InjectRepository(OperatorEntity)
    private readonly OperatorRepository: Repository<OperatorEntity>,
    private readonly redisService: RedisService,
  ) {
    super();
  }

  protected get repository(): Repository<OperatorEntity> {
    return this.OperatorRepository;
  }

  protected getMapperResponseEntityField(entity: OperatorEntity): Promise<OperatorResponseDto> {
    return OperatorMapper.toDto(entity);
  }

  public async create(dto: CreateOperatorRequestDto): Promise<OperatorResponseDto> {
    try {
      let entity = OperatorMapper.toCreateEntity(dto);
      entity = await this.OperatorRepository.save(entity);
      return OperatorMapper.toDto(entity);
    } catch (error) {
      handleError(error);
    }
  }

  public async findAllForSelectOptions(): Promise<OperatorSelectOptionResponseDto[]> {
    try {
      const cacheKey = RedisCacheKeys.OPERATOR.SELECT;
      const cachedOperators = await this.redisService.get<OperatorSelectOptionResponseDto[]>(cacheKey);
      if (cachedOperators !== null) return cachedOperators;
      const entities = await this.OperatorRepository.find();
      const mappedOperators = await Promise.all(
        entities.map((entity) => OperatorMapper.toSelectOptionDto(entity)),
      );
      await this.redisService.set<OperatorSelectOptionResponseDto[]>(cacheKey, mappedOperators);
      return mappedOperators;
    } catch (error) {
      handleError(error);
    }
  }

  public async findOne(id: number): Promise<OperatorResponseDto> {
    try {
      const cacheKey = RedisCacheKeys.OPERATOR.DETAIL(id);
      const cachedOperator = await this.redisService.get<OperatorResponseDto>(cacheKey);
      if (cachedOperator !== null) return cachedOperator;
      const entity = await this.OperatorRepository.findOne({
        where: { id },
        relations: {
          createdBy: true,
        },
      });
      if (!entity) throw new NotFoundException('Operator not found');
      const mappedOperator = await OperatorMapper.toDto(entity);
      await this.redisService.set<OperatorResponseDto>(cacheKey, mappedOperator);
      return mappedOperator;
    } catch (error) {
      handleError(error);
    }
  }

  public async update(id: number, dto: UpdateOperatorRequestDto): Promise<OperatorResponseDto> {
    try {
      let entity = await this.OperatorRepository.findOneBy({ id });
      if (!entity) throw new NotFoundException('Operator not found');
      entity = OperatorMapper.toUpdateEntity(entity, dto);
      entity = await this.OperatorRepository.save(entity);
      await this.redisService.del(RedisCacheKeys.OPERATOR.DETAIL(id));
      return OperatorMapper.toDto(entity);
    } catch (error) {
      handleError(error);
    }
  }

  public async remove(id: number): Promise<void> {
    try {
      const entity = await this.OperatorRepository.findOneBy({ id });
      if (!entity) throw new NotFoundException('Operator not found');
      await this.OperatorRepository.softDelete(id);
      await this.redisService.del(RedisCacheKeys.OPERATOR.DETAIL(id));
    } catch (error) {
      handleError(error);
    }
  }
}
