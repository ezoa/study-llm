import { IsString, IsOptional, IsEnum, IsArray, IsBoolean } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { TemplateType, TemplateStatus } from '../../model/template.model';

export class UpdateTemplateDto {
  @ApiPropertyOptional({ description: 'Nom unique du template' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Sujet pour les emails' })
  @IsString()
  @IsOptional()
  subject?: string;

  @ApiPropertyOptional({ description: 'Titre du template' })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ description: 'Description du template' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'Type de template', enum: TemplateType })
  @IsEnum(TemplateType)
  @IsOptional()
  type?: TemplateType;

  @ApiPropertyOptional({ description: 'Statut du template', enum: TemplateStatus })
  @IsEnum(TemplateStatus)
  @IsOptional()
  status?: TemplateStatus;

  @ApiPropertyOptional({ description: 'Contenu HTML du template' })
  @IsString()
  @IsOptional()
  htmlContent?: string;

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
