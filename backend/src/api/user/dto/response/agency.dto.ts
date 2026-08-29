import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { AgencyType } from "../../model/agency.model";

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

    @ApiPropertyOptional({ enum: AgencyType })
    agencyType?: AgencyType;

    @ApiPropertyOptional()
    promotionCompany?: string;

    @ApiProperty()
    createdAt: Date;

    @ApiProperty()
    updatedAt: Date;
}
