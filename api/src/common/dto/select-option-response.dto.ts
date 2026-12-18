import { ApiProperty } from "@nestjs/swagger";

export class SelectOptionResponseDto {
    @ApiProperty()
    id: number;

    @ApiProperty()
    nameEn: string;

    @ApiProperty()
    nameKh: string;
}