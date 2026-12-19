import { AttachmentDto } from "@/common/dto/attachment.dto";
import { 
    ApiHideProperty, 
    ApiProperty, 
    ApiPropertyOptional
} from "@nestjs/swagger";
import { 
    IsBoolean, 
    IsEmail, 
    IsNotEmpty, 
    IsOptional, 
    IsString 
} from "class-validator";

export class CreateOperatorRequestDto {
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
    @IsNotEmpty()
    @IsString()
    phone: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional()
    @IsOptional()
    address?: string;

    @ApiPropertyOptional()
    @IsOptional()
    logo?: AttachmentDto;

    @ApiPropertyOptional()
    @IsOptional()
    description?: string;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    isActive: boolean;

    @ApiHideProperty()
    createdById: number;
}
