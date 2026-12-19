import { Module } from '@nestjs/common';
import { OperatorService } from './operator.service';
import { OperatorController } from './operator.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OperatorEntity } from './entities/operator.entity';
import { RedisModule } from '@/redis/redis.module';
import { UserEntity } from '../../system/user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OperatorEntity,
      UserEntity,
    ]),
    RedisModule,
  ],
  controllers: [OperatorController],
  providers: [OperatorService],
})
export class OperatorModule {}
