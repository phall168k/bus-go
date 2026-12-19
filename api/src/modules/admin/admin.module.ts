import { Module } from '@nestjs/common';
import { SystemModule } from './system/system.module';
import { MasterDataModule } from './master-data/master-data.module';
import { BusOperatorModule } from './bus-operator/bus-operator.module';

@Module({
  imports: [
    SystemModule, 
    MasterDataModule, 
    BusOperatorModule,
  ]
})
export class AdminModule {}
