import { IsString, IsNotEmpty, IsOptional, IsEnum, IsArray, IsBoolean, IsMongoId } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TemplateType, TemplateStatus } from '../../model/template.model';

export class CreateTemplateDto {
  @ApiProperty({ description: 'Nom unique du template' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Sujet pour les emails' })
  @IsString()
  @IsNotEmpty()
  subject: string;

  @ApiProperty({ description: 'Titre du template' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiPropertyOptional({ description: 'Description du template' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Type de template', enum: TemplateType })
  @IsEnum(TemplateType)
  type: TemplateType;

  @ApiPropertyOptional({ description: 'Statut du template', enum: TemplateStatus, default: TemplateStatus.DRAFT })
  @IsEnum(TemplateStatus)
  @IsOptional()
  status?: TemplateStatus;

  @ApiProperty({ description: 'Contenu HTML du template' })
  @IsString()
  @IsNotEmpty()
  htmlContent: string;

  @ApiPropertyOptional({ description: 'Version texte du template' })
  @IsString()
  @IsOptional()
  textContent?: string;

  @ApiPropertyOptional({ description: 'Variables disponibles dans le template', type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  variables?: string[];

  @ApiPropertyOptional({ description: 'Catégories pour organiser les templates', type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  categories?: string[];

  @ApiPropertyOptional({ description: 'Langue du template' })
  @IsString()
  @IsOptional()
  language?: string;

  @ApiPropertyOptional({ description: 'Version du template' })
  @IsString()
  @IsOptional()
  version?: string;

  @ApiPropertyOptional({ description: 'Si c\'est le template par défaut pour ce type' })
  @IsBoolean()
  @IsOptional()
  isDefault?: boolean;
}
