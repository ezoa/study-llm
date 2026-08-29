import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class AgencyObject {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    nom: string;

    @ApiPropertyOptional()
    @Expose()
    description?: string;

    @ApiPropertyOptional()
    @Expose()
    logo?: string;

    @ApiPropertyOptional()
    @Expose()
    email?: string;

    @ApiPropertyOptional()
    @Expose()
    phone?: string;

    @ApiPropertyOptional()
    @Expose()
    enable?: boolean;
}
