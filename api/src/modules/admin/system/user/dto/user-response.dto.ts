import { AttachmentDto } from "@/common/dto/attachment.dto";
import { ApiProperty } from "@nestjs/swagger";
import { RoleResponseDto } from "../../role/dto/role-response.dto";
import { OperatorSelectOptionResponseDto } from "@/modules/admin/fleet/operator/dto/operator-select-option-response.dto";

export class UserResponseDto {
    @ApiProperty()
    id: number;

    @ApiProperty()
    nameEn: string;

    @ApiProperty()
    nameKh: string;

    @ApiProperty()
    username: string;

    @ApiProperty()
    email: string;
    
    @ApiProperty()
    profile: AttachmentDto;

    @ApiProperty()
    isActive: boolean;

    @ApiProperty()
    isSuperUser: boolean;

    @ApiProperty()
    roles: RoleResponseDto[];

    @ApiProperty({ 
        type: [OperatorSelectOptionResponseDto] 
    })
    operators: OperatorSelectOptionResponseDto[];

    @ApiProperty()
    createdAt: Date;

    @ApiProperty()
    updatedAt: Date;

    @ApiProperty()
    deletedAt: Date;
}