import { Injectable, Logger, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { TemplateRepository } from '../repository/template.repository';
import { TemplateMapper } from '../mapper/template.mapper';
import { CreateTemplateDto } from '../dto/request/create-template.dto';
import { UpdateTemplateDto } from '../dto/request/update-template.dto';
import { TemplateFiltersDto } from '../dto/request/template-filters.dto';
import { RenderTemplateDto } from '../dto/request/render-template.dto';
import { TemplateDto } from '../dto/response/template.dto';
import { TemplateType, TemplateStatus } from '../model/template.model';
import { RenderedTemplateDto } from '../dto/response/rendered-template.dto';

@Injectable()
export class TemplateService {
  private readonly logger = new Logger(TemplateService.name);

  constructor(
    private readonly templateRepository: TemplateRepository,
  ) {}

  async create(createTemplateDto: CreateTemplateDto, createdBy: string): Promise<TemplateDto> {
    // Vérifier si le nom existe déjà
    const existingTemplate = await this.templateRepository.findByName(createTemplateDto.name);
    if (existingTemplate) {
      throw new ConflictException('Un template avec ce nom existe déjà');
    }

    // Valider le contenu HTML
    this.validateHtmlContent(createTemplateDto.htmlContent);

    const template = await this.templateRepository.create(createTemplateDto, createdBy);
    
    this.logger.log(`Template created: ${template.name} by ${createdBy}`);
    
    return TemplateMapper.toDto(template);
  }

  async findById(id: string): Promise<TemplateDto> {
    const template = await this.templateRepository.findById(id);

    if (!template) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    return TemplateMapper.toDto(template);
  }

  async findByName(name: string): Promise<TemplateDto> {
    const template = await this.templateRepository.findByName(name);

    if (!template) {
      throw new NotFoundException(`Template ${name} non trouvé`);
    }

    return TemplateMapper.toDto(template);
  }

  async findAll(page: number = 1, limit: number = 10): Promise<TemplateDto[]> {
    const templates = await this.templateRepository.findAll(page, limit);
    return TemplateMapper.toDtoList(templates);
  }

  async findByFilters(filters: TemplateFiltersDto, page: number = 1, limit: number = 10): Promise<TemplateDto[]> {
    const templates = await this.templateRepository.findByFilters(filters, page, limit);
    return TemplateMapper.toDtoList(templates);
  }

  async findByType(type: TemplateType, status?: TemplateStatus): Promise<TemplateDto[]> {
    const templates = await this.templateRepository.findByType(type, status);
    return TemplateMapper.toDtoList(templates);
  }

  async findDefaultByType(type: TemplateType, language?: string): Promise<TemplateDto> {
    const template = await this.templateRepository.findDefaultByType(type, language);

    if (!template) {
      throw new NotFoundException(`Aucun template par défaut trouvé pour le type ${type}`);
    }

    return TemplateMapper.toDto(template);
  }

  async findActiveByType(type: TemplateType, language?: string): Promise<TemplateDto[]> {
    const templates = await this.templateRepository.findActiveByType(type, language);
    return TemplateMapper.toDtoList(templates);
  }

  async update(id: string, updateTemplateDto: UpdateTemplateDto, updatedBy: string): Promise<TemplateDto> {
    const existingTemplate = await this.templateRepository.findById(id);

    if (!existingTemplate) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    // Vérifier si le nouveau nom existe déjà (si modifié)
    if (updateTemplateDto.name && updateTemplateDto.name !== existingTemplate.name) {
      const existingWithName = await this.templateRepository.findByName(updateTemplateDto.name);
      if (existingWithName) {
        throw new ConflictException('Un template avec ce nom existe déjà');
      }
    }

    // Valider le contenu HTML si modifié
    if (updateTemplateDto.htmlContent) {
      this.validateHtmlContent(updateTemplateDto.htmlContent);
    }

    const updatedTemplate = await this.templateRepository.update(id, updateTemplateDto, updatedBy);

    if (!updatedTemplate) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    this.logger.log(`Template updated: ${updatedTemplate.name}`);
    
    return TemplateMapper.toDto(updatedTemplate);
  }

  async delete(id: string): Promise<void> {
    const template = await this.templateRepository.findById(id);

    if (!template) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    await this.templateRepository.delete(id);
    this.logger.log(`Template deleted: ${template.name}`);
  }

  async publish(id: string, publishedBy: string): Promise<TemplateDto> {
    const template = await this.templateRepository.findById(id);

    if (!template) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    if (template.status === TemplateStatus.ACTIVE) {
      throw new BadRequestException('Le template est déjà publié');
    }

    const publishedTemplate = await this.templateRepository.publish(id, publishedBy);

    if (!publishedTemplate) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    this.logger.log(`Template published: ${publishedTemplate.name}`);
    
    return TemplateMapper.toDto(publishedTemplate);
  }

  async archive(id: string, archivedBy: string): Promise<TemplateDto> {
    const template = await this.templateRepository.findById(id);

    if (!template) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    if (template.status === TemplateStatus.INACTIVE) {
      throw new BadRequestException('Le template est déjà archivé');
    }

    const archivedTemplate = await this.templateRepository.archive(id, archivedBy);

    if (!archivedTemplate) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    this.logger.log(`Template archived: ${archivedTemplate.name}`);
    
    return TemplateMapper.toDto(archivedTemplate);
  }

  async duplicate(id: string, newName: string, duplicatedBy: string): Promise<TemplateDto> {
    const template = await this.templateRepository.findById(id);

    if (!template) {
      throw new NotFoundException(`Template avec l'ID ${id} non trouvé`);
    }

    // Vérifier si le nouveau nom existe déjà
    const existingTemplate = await this.templateRepository.findByName(newName);
    if (existingTemplate) {
      throw new ConflictException('Un template avec ce nom existe déjà');
    }

    const duplicatedTemplate = await this.templateRepository.duplicate(id, newName, duplicatedBy);
    
    this.logger.log(`Template duplicated: ${template.name} -> ${newName}`);
    
    return TemplateMapper.toDto(duplicatedTemplate);
  }

  async renderTemplate(renderTemplateDto: RenderTemplateDto): Promise<RenderedTemplateDto> {
    const { templateName, variables = {}, language } = renderTemplateDto;

    // Trouver le template
    let template: any;
    try {
      template = await this.findByName(templateName);
    } catch (error) {
      throw new NotFoundException(`Template ${templateName} non trouvé`);
    }

    // Vérifier que le template est actif
    if (template.status !== TemplateStatus.ACTIVE) {
      throw new BadRequestException(`Le template ${templateName} n'est pas actif`);
    }

    // Vérifier la langue si spécifiée
    if (language && template.language && template.language !== language) {
      throw new BadRequestException(`Le template ${templateName} n'est pas disponible en ${language}`);
    }

    // Rendre le template avec les variables
    const renderedHtml = this.renderContent(template.htmlContent, variables);
    const renderedText = template.textContent ? this.renderContent(template.textContent, variables) : '';

    return TemplateMapper.toRenderedDto(
      template,
      renderedHtml,
      renderedText,
      variables,
      language || template.language || 'fr'
    );
  }

  async renderTemplateByName(name: string, variables: Record<string, any> = {}, language?: string): Promise<RenderedTemplateDto> {
    return this.renderTemplate({ templateName: name, variables, language });
  }

  async getStats(): Promise<any> {
    return await this.templateRepository.getStats();
  }

  async getCategories(): Promise<string[]> {
    return await this.templateRepository.getCategories();
  }

  async getLanguages(): Promise<string[]> {
    return await this.templateRepository.getLanguages();
  }

  private validateHtmlContent(htmlContent: string): void {
    if (!htmlContent || htmlContent.trim().length === 0) {
      throw new BadRequestException('Le contenu HTML ne peut pas être vide');
    }

    // Vérifications basiques de sécurité
    const dangerousPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi,
    ];

    for (const pattern of dangerousPatterns) {
      if (pattern.test(htmlContent)) {
        throw new BadRequestException('Le contenu HTML contient des éléments dangereux');
      }
    }
  }

  private renderContent(content: string, variables: Record<string, any>): string {
    let renderedContent = content;

    // Remplacer les variables {{variableName}}
    for (const [key, value] of Object.entries(variables)) {
      const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
      renderedContent = renderedContent.replace(regex, String(value));
    }

    // Remplacer les variables non définies par une chaîne vide
    renderedContent = renderedContent.replace(/{{\s*\w+\s*}}/g, '');

    return renderedContent;
  }
}
