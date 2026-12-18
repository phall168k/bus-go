import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateRoleRequestDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MaxLength(150)
    nameEn: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MaxLength(150)
    nameKh: string;

    @ApiProperty({
        type: [Number],
        description: 'List of permission ids assigned to the role',
        example: [1, 2, 3, 4, 5],
        uniqueItems: true,
        minItems: 1,
    })
    @IsArray()
    @ArrayNotEmpty()
    @ArrayUnique()
    @IsInt({ each: true })
    @Min(1, { each: true })
    permissions: number[];

}
