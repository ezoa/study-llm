import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";


export class AgencyDto {
    @ApiProperty()
    id: number;

    @ApiProperty()
    title: string;

    @ApiProperty()
    description: string;

    @ApiPropertyOptional()
    email?: string;

    @ApiPropertyOptional()
    contact?: string;

    @ApiProperty()
    isActive: boolean;

    @ApiProperty()
    enable: boolean;

    @ApiPropertyOptional()
    establismentDate?: Date;

    @ApiProperty()
    createdAt: Date;

    @ApiProperty()
    updatedAt: Date;


}
