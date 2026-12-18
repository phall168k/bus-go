import { ApiProperty } from "@nestjs/swagger";

export class PermissionResponseDto {
    @ApiProperty()
    id: number;

    @ApiProperty({
        type: String,
        maxLength: 160,
        description: 'Unique permission name.',
        example: 'busgo.read',
    })
    name: string;
}

export class PermissionSelectOptionResponseDto extends PermissionResponseDto {
    @ApiProperty({
        type: [PermissionResponseDto],
        description: 'Nested child permissions.',
    })
    children: PermissionResponseDto[];
}

