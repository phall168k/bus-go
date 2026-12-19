import { Module } from '@nestjs/common';
import { StationService } from './station.service';
import { StationController } from './station.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StationEntity } from './entities/station.entity';
import { RedisModule } from '@/redis/redis.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StationEntity,
    ]),
    RedisModule,
  ],
  controllers: [StationController],
  providers: [StationService],
})
export class StationModule {}
