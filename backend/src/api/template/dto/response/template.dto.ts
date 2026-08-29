import { Expose, Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { TemplateType, TemplateStatus } from '../../model/template.model';

export class TemplateDto {
  @ApiProperty({ description: 'ID du template' })
  @Expose()
  id: string;

  @ApiProperty({ description: 'Nom unique du template' })
  @Expose()
  name: string;

  @ApiProperty({ description: 'Sujet pour les emails' })
  @Expose()
  subject: string;

  @ApiProperty({ description: 'Titre du template' })
  @Expose()
  title: string;

  @ApiProperty({ description: 'Description du template' })
  @Expose()
  description: string;

  @ApiProperty({ description: 'Type de template', enum: TemplateType })
  @Expose()
  type: TemplateType;

  @ApiProperty({ description: 'Statut du template', enum: TemplateStatus })
  @Expose()
  status: TemplateStatus;

  @ApiProperty({ description: 'Contenu HTML du template' })
  @Expose()
  htmlContent: string;

  @ApiProperty({ description: 'Version texte du template' })
  @Expose()
  textContent: string;

  @ApiProperty({ description: 'Variables disponibles dans le template', type: [String] })
  @Expose()
  variables: string[];

  @ApiProperty({ description: 'Catégories pour organiser les templates', type: [String] })
  @Expose()
  categories: string[];

  @ApiProperty({ description: 'Langue du template' })
  @Expose()
  language: string;

  @ApiProperty({ description: 'Version du template' })
  @Expose()
  version: string;

  @ApiProperty({ description: 'Si c\'est le template par défaut pour ce type' })
  @Expose()
  isDefault: boolean;

  @ApiProperty({ description: 'ID de l\'utilisateur qui a créé le template' })
  @Expose()
  createdBy: string;

  @ApiProperty({ description: 'ID de l\'utilisateur qui a mis à jour le template' })
  @Expose()
  updatedBy: string;

  @ApiProperty({ description: 'Date de publication' })
  @Expose()
  @Transform(({ value }) => value?.toISOString())
  publishedAt: Date;

  @ApiProperty({ description: 'Date d\'archivage' })
  @Expose()
  @Transform(({ value }) => value?.toISOString())
  archivedAt: Date;

  @ApiProperty({ description: 'Date de création' })
  @Expose()
  @Transform(({ value }) => value?.toISOString())
  createdAt: Date;

  @ApiProperty({ description: 'Date de mise à jour' })
  @Expose()
  @Transform(({ value }) => value?.toISOString())
  updatedAt: Date;
}
