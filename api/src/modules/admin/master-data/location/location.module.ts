import { Module } from '@nestjs/common';
import { LocationService } from './location.service';
import { LocationController } from './location.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocationEntity } from './entities/location.entity';
import { RedisModule } from '@/redis/redis.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      LocationEntity,
    ]),
    RedisModule,
  ],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
