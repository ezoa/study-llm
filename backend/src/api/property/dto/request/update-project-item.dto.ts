import { 
    IsString, 
    IsOptional, 
    IsNumber, 
    IsBoolean, 
    IsMongoId,
    IsArray,
    Min 
} from 'class-validator';

export class UpdateProjectItemDto {
    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsNumber()
    @Min(0, { message: 'Le prix doit être positif' })
    prix?: number;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    contents_photos?: string[]; // Nouvelles images en base64 pour les photos

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    contents_plans?: string[]; // Nouvelles images en base64 pour les plans

    @IsOptional()
    @IsMongoId({ message: 'ID de type de propriété invalide' })
    typePropriete?: string;

    // Caractéristiques optionnelles
    @IsOptional()
    @IsNumber()
    @Min(0)
    nombreChambres?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    nombreSallesBain?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    nombreSallesDouche?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    nombreParking?: number;

    @IsOptional()
    @IsBoolean()
    contientPiscine?: boolean;

    @IsOptional()
    @IsBoolean()
    contientJacuzzi?: boolean;

    @IsOptional()
    @IsNumber()
    @Min(0)
    surfaceHabitable?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    surfaceTotale?: number;

    @IsOptional()
    @IsNumber()
    anneeConstruction?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    nombreNiveaux?: number;

    @IsOptional()
    @IsBoolean()
    enable?: boolean;
}
