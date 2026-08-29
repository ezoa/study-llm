import { IsString, IsNotEmpty, IsOptional, IsObject } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RenderTemplateDto {
  @ApiProperty({ description: 'Nom du template à rendre' })
  @IsString()
  @IsNotEmpty()
  templateName: string;

  @ApiPropertyOptional({ description: 'Variables à injecter dans le template' })
  @IsObject()
  @IsOptional()
  variables?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Langue du template' })
  @IsString()
  @IsOptional()
  language?: string;
}
