import { Module } from '@nestjs/common';
import { SystemModule } from './system/system.module';
import { MasterDataModule } from './master-data/master-data.module';
import { FleetModule } from './fleet/fleet.module';

@Module({
  imports: [
    SystemModule, 
    MasterDataModule, 
    FleetModule,
  ]
})
export class AdminModule {}
