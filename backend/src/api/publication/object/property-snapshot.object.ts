import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";



export class PropertyTypeSnapshotObject {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    nom: string;

    @ApiPropertyOptional()
    @Expose()
    description?: string;
}

export class PropertySnapshotObject {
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

    @ApiProperty({ type: PropertyTypeSnapshotObject })
    @Expose()
    @Type(() => PropertyTypeSnapshotObject)
    typePropriete: PropertyTypeSnapshotObject;

    @Expose()
    localisation: string;

    // Quelques caractéristiques essentielles
    @ApiPropertyOptional()
    @Expose()
    nombreChambres?: number;

    @ApiPropertyOptional()
    @Expose()
    nombreSallesBain?: number;

    @ApiPropertyOptional()
    @Expose()
    surfaceHabitable?: number;

    @ApiPropertyOptional()
    @Expose()
    contientPiscine?: boolean;

    @ApiProperty()
    @Expose()
    nombreVues: number;

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    createdAt: Date;
}
