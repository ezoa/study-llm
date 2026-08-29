import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class RenderedTemplateDto {
  @ApiProperty({ description: 'Nom du template' })
  @Expose()
  templateName: string;

  @ApiProperty({ description: 'Sujet du template' })
  @Expose()
  subject: string;

  @ApiProperty({ description: 'Contenu HTML rendu' })
  @Expose()
  htmlContent: string;

  @ApiProperty({ description: 'Contenu texte rendu' })
  @Expose()
  textContent: string;

  @ApiProperty({ description: 'Variables utilisées' })
  @Expose()
  variables: Record<string, any>;

  @ApiProperty({ description: 'Langue utilisée' })
  @Expose()
  language: string;
}
