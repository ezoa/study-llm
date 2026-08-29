import { IsString, IsOptional, IsObject, IsMongoId, IsNumber, IsBoolean, IsArray } from 'class-validator';
import { ZoneDto } from '../../object/zone.object';

export class CreatePropertyDto {
  @IsString()
  nom: string;

  @IsString()
  description: string;

  @IsMongoId()
  typePropriete: string;

  @IsOptional()
  enable?: boolean;

  // Caractéristiques
  @IsOptional()
  @IsNumber()
  nombreChambres?: number;

  @IsOptional()
  @IsNumber()
  nombreSallesBain?: number;

  @IsOptional()
  @IsNumber()
  nombreSallesDouche?: number;

  @IsOptional()
  @IsNumber()
  nombreParking?: number;

  @IsOptional()
  @IsBoolean()
  contientPiscine?: boolean;

  @IsOptional()
  @IsBoolean()
  contientJacuzzi?: boolean;

  @IsOptional()
  @IsNumber()
  surfaceHabitable?: number;

  @IsOptional()
  @IsNumber()
  surfaceTotale?: number;

  @IsOptional()
  @IsNumber()
  anneeConstruction?: number;

  @IsOptional()
  @IsNumber()
  nombreNiveaux?: number;

  // Commodités
  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  commodites?: string[];

  // Photos en base64 depuis le frontend
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  contents?: string[];

  // Photos (URLs générées après upload)
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  photos?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  thumbnails?: string[];

  // Localisation
  @IsObject()
  localisation: ZoneDto;

  // Références
  @IsOptional()
  @IsMongoId()
  agent?: string;

  @IsOptional()
  @IsMongoId()
  agency?: string;
}
