import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class AgentObject {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    nom: string;

    @ApiProperty()
    @Expose()
    prenom: string;

    @ApiProperty()
    @Expose()
    email: string;

    @ApiProperty()
    @Expose()
    phone: string;

    @ApiPropertyOptional()
    @Expose()
    enable?: boolean;
}
