import { Module } from '@nestjs/common';
import { LocationModule } from './location/location.module';
import { StationModule } from './station/station.module';

@Module({
  imports: [
    LocationModule,
    StationModule,
  ],
})
export class MasterDataModule {}
