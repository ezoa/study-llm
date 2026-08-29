import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class ProjectSnapshotObject {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    nom: string;

    @ApiProperty()
    @Expose()
    description: string;

    @ApiProperty({ type: [String] })
    @Expose()
    thumbnails: string[];

    @ApiPropertyOptional()
    @Expose()
    itemsCount?: number; // Nombre d'items dans le projet

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    createdAt: Date;
}
