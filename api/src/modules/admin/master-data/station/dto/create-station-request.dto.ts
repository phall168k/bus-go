import { 
    ApiHideProperty, 
    ApiProperty, 
    ApiPropertyOptional
} from "@nestjs/swagger";
import { 
    IsBoolean, 
    IsNotEmpty, 
    IsOptional, 
    IsString 
} from "class-validator";

export class CreateStationRequestDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    code: string;

    @ApiProperty()
    @IsNotEmpty()
    locationId: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    nameEn: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    nameKh: string;

    @ApiPropertyOptional()
    @IsOptional()
    address?: string;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    isActive: boolean;

    @ApiHideProperty()
    createdById: number;
}
