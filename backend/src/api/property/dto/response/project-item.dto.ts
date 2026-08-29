import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { PropertyTypeDto } from "./property-type.dto";

export class ProjectItemDto {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    description: string;

    @ApiProperty()
    @Expose()
    prix: number;

    @ApiProperty({ type: [String] })
    @Expose()
    photos: string[];

    @ApiProperty({ type: [String] })
    @Expose()
    plans: string[];

    @ApiProperty({ type: PropertyTypeDto })
    @Expose()
    @Type(() => PropertyTypeDto)
    typePropriete: PropertyTypeDto;

    // Caractéristiques
    @ApiPropertyOptional()
    @Expose()
    nombreChambres?: number;

    @ApiPropertyOptional()
    @Expose()
    nombreSallesBain?: number;

    @ApiPropertyOptional()
    @Expose()
    nombreSallesDouche?: number;

    @ApiPropertyOptional()
    @Expose()
    nombreParking?: number;

    @ApiProperty()
    @Expose()
    contientPiscine: boolean;

    @ApiProperty()
    @Expose()
    contientJacuzzi: boolean;

    @ApiPropertyOptional()
    @Expose()
    surfaceHabitable?: number;

    @ApiPropertyOptional()
    @Expose()
    surfaceTotale?: number;

    @ApiPropertyOptional()
    @Expose()
    anneeConstruction?: number;

    @ApiPropertyOptional()
    @Expose()
    nombreNiveaux?: number;

    @ApiProperty()
    @Expose()
    enable: boolean;

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    createdAt: Date;

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
}

export class ProjectItemLightDto {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    description: string;

    @ApiProperty()
    @Expose()
    prix: number;

    @ApiProperty({ type: [String] })
    @Expose()
    photos: string[];

    @ApiProperty({ type: PropertyTypeDto })
    @Expose()
    @Type(() => PropertyTypeDto)
    typePropriete: PropertyTypeDto;
}
