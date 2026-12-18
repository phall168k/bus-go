import { 
    ApiHideProperty, 
    ApiProperty 
} from "@nestjs/swagger";
import { 
    IsBoolean, 
    IsNotEmpty, 
    IsOptional, 
    IsString 
} from "class-validator";

export class CreateLocationRequestDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    code: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    nameEn: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    nameKh: string;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    isActive: boolean;

    @ApiHideProperty()
    createdById: number;
}
