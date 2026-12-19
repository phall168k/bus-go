import { PartialType } from '@nestjs/swagger';
import { CreateStationRequestDto } from './create-station-request.dto';

export class UpdateStationRequestDto extends PartialType(CreateStationRequestDto) {}
