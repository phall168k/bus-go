import { PartialType } from '@nestjs/swagger';
import { CreateOperatorRequestDto } from './create-operator-request.dto';

export class UpdateOperatorRequestDto extends PartialType(CreateOperatorRequestDto) {}
