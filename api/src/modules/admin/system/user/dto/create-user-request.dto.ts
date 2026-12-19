import { AttachmentDto } from "@/common/dto/attachment.dto";
import { 
    ApiProperty, 
    ApiPropertyOptional 
} from "@nestjs/swagger";
import { 
    IsArray,
    ArrayUnique,
    IsBoolean, 
    IsEmail, 
    IsNotEmpty, 
    IsOptional, 
    IsString, 
    MaxLength, 
    ArrayNotEmpty,
    IsInt,
    Min
} from "class-validator";

export class CreateUserRequestDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MaxLength(250)
    nameEn: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MaxLength(250)
    nameKh: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MaxLength(250)
    username: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsEmail()
    @MaxLength(250)
    email: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    password: string;

    @ApiPropertyOptional()
    @IsOptional()
    profile?: AttachmentDto;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @ApiProperty({
        type: [Number],
        description: 'List of role ids assigned to the user',
        example: [1, 2, 3, 4, 5],
        uniqueItems: true,
        minItems: 1,
    })
    @IsArray()
    @ArrayNotEmpty()
    @ArrayUnique()
    @IsInt({ each: true })
    @Min(1, { each: true })
    roles: number[];

    @ApiProperty({
        type: [Number],
        description: 'List of operator ids assigned to the user',
        example: [1, 2, 3, 4, 5],
        uniqueItems: true,
        minItems: 1,
    })
    @IsArray()
    @ArrayNotEmpty()
    @ArrayUnique()
    @IsInt({ each: true })
    @Min(1, { each: true })
    operators: number[];
}
