import { plainToClass } from 'class-transformer';
import { TemplateEntity } from '../model/template.model';
import { TemplateDto } from '../dto/response/template.dto';
import { RenderedTemplateDto } from '../dto/response/rendered-template.dto';

export class TemplateMapper {
  static toDto(template: TemplateEntity): TemplateDto {
    return plainToClass(TemplateDto, {
      id: template._id?.toString(),
      name: template.name,
      subject: template.subject,
      title: template.title,
      description: template.description,
      type: template.type,
      status: template.status,
      htmlContent: template.htmlContent,
      textContent: template.textContent,
      variables: template.variables,
      categories: template.categories,
      language: template.language,
      version: template.version,
      isDefault: template.isDefault,
      createdBy: template.createdBy,
      updatedBy: template.updatedBy,
      publishedAt: template.publishedAt,
      archivedAt: template.archivedAt,
      createdAt: template.createdAt,
      updatedAt: template.updatedAt,
    });
  }

  static toDtoList(templates: TemplateEntity[]): TemplateDto[] {
    return templates.map(template => this.toDto(template));
  }

  static toRenderedDto(
    template: TemplateEntity,
    renderedHtml: string,
    renderedText: string,
    variables: Record<string, any>,
    language: string
  ): RenderedTemplateDto {
    return plainToClass(RenderedTemplateDto, {
      templateName: template.name,
      subject: template.subject,
      htmlContent: renderedHtml,
      textContent: renderedText,
      variables,
      language,
    });
  }
}
