import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { TemplateService } from '../service/template.service';
import { CreateTemplateDto } from '../dto/request/create-template.dto';
import { UpdateTemplateDto } from '../dto/request/update-template.dto';
import { TemplateFiltersDto } from '../dto/request/template-filters.dto';
import { RenderTemplateDto } from '../dto/request/render-template.dto';
import { TemplateDto } from '../dto/response/template.dto';
import { TemplateType, TemplateStatus } from '../model/template.model';
import { RenderedTemplateDto } from '../dto/response/rendered-template.dto';

@Controller('templates')
@ApiTags('Templates')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class TemplateController {
  constructor(private readonly templateService: TemplateService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un nouveau template' })
  @ApiResponse({ status: 201, description: 'Template créé avec succès', type: TemplateDto })
  @ApiResponse({ status: 409, description: 'Un template avec ce nom existe déjà' })
  async create(
    @Body() createTemplateDto: CreateTemplateDto,
    @Request() req: any,
  ): Promise<TemplateDto> {
    return await this.templateService.create(createTemplateDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les templates' })
  @ApiResponse({ status: 200, description: 'Liste des templates récupérée', type: [TemplateDto] })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<TemplateDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.templateService.findAll(pageNum, limitNum);
  }

  @Get('filter')
  @ApiOperation({ summary: 'Filtrer les templates' })
  @ApiResponse({ status: 200, description: 'Templates filtrés récupérés', type: [TemplateDto] })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async findByFilters(
    @Query() filters: TemplateFiltersDto,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<TemplateDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.templateService.findByFilters(filters, pageNum, limitNum);
  }

  @Get('type/:type')
  @ApiOperation({ summary: 'Récupérer les templates par type' })
  @ApiResponse({ status: 200, description: 'Templates par type récupérés', type: [TemplateDto] })
  @ApiQuery({ name: 'status', required: false, enum: TemplateStatus })
  async findByType(
    @Param('type') type: TemplateType,
    @Query('status') status?: TemplateStatus,
  ): Promise<TemplateDto[]> {
    return await this.templateService.findByType(type, status);
  }

  @Get('type/:type/default')
  @ApiOperation({ summary: 'Récupérer le template par défaut pour un type' })
  @ApiResponse({ status: 200, description: 'Template par défaut récupéré', type: TemplateDto })
  @ApiQuery({ name: 'language', required: false, type: String })
  async findDefaultByType(
    @Param('type') type: TemplateType,
    @Query('language') language?: string,
  ): Promise<TemplateDto> {
    return await this.templateService.findDefaultByType(type, language);
  }

  @Get('type/:type/active')
  @ApiOperation({ summary: 'Récupérer les templates actifs par type' })
  @ApiResponse({ status: 200, description: 'Templates actifs récupérés', type: [TemplateDto] })
  @ApiQuery({ name: 'language', required: false, type: String })
  async findActiveByType(
    @Param('type') type: TemplateType,
    @Query('language') language?: string,
  ): Promise<TemplateDto[]> {
    return await this.templateService.findActiveByType(type, language);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un template par ID' })
  @ApiResponse({ status: 200, description: 'Template récupéré', type: TemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  async findById(@Param('id') id: string): Promise<TemplateDto> {
    return await this.templateService.findById(id);
  }

  @Get('name/:name')
  @ApiOperation({ summary: 'Récupérer un template par nom' })
  @ApiResponse({ status: 200, description: 'Template récupéré', type: TemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  async findByName(@Param('name') name: string): Promise<TemplateDto> {
    return await this.templateService.findByName(name);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour un template' })
  @ApiResponse({ status: 200, description: 'Template mis à jour', type: TemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  @ApiResponse({ status: 409, description: 'Un template avec ce nom existe déjà' })
  async update(
    @Param('id') id: string,
    @Body() updateTemplateDto: UpdateTemplateDto,
    @Request() req: any,
  ): Promise<TemplateDto> {
    return await this.templateService.update(id, updateTemplateDto, req.user.id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un template' })
  @ApiResponse({ status: 204, description: 'Template supprimé' })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  async delete(@Param('id') id: string): Promise<void> {
    return await this.templateService.delete(id);
  }

  @Put(':id/publish')
  @ApiOperation({ summary: 'Publier un template' })
  @ApiResponse({ status: 200, description: 'Template publié', type: TemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  @ApiResponse({ status: 400, description: 'Le template est déjà publié' })
  async publish(
    @Param('id') id: string,
    @Request() req: any,
  ): Promise<TemplateDto> {
    return await this.templateService.publish(id, req.user.id);
  }

  @Put(':id/archive')
  @ApiOperation({ summary: 'Archiver un template' })
  @ApiResponse({ status: 200, description: 'Template archivé', type: TemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  @ApiResponse({ status: 400, description: 'Le template est déjà archivé' })
  async archive(
    @Param('id') id: string,
    @Request() req: any,
  ): Promise<TemplateDto> {
    return await this.templateService.archive(id, req.user.id);
  }

  @Post(':id/duplicate')
  @ApiOperation({ summary: 'Dupliquer un template' })
  @ApiResponse({ status: 201, description: 'Template dupliqué', type: TemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  @ApiResponse({ status: 409, description: 'Un template avec ce nom existe déjà' })
  async duplicate(
    @Param('id') id: string,
    @Body('newName') newName: string,
    @Request() req: any,
  ): Promise<TemplateDto> {
    return await this.templateService.duplicate(id, newName, req.user.id);
  }

  @Post('render')
  @ApiOperation({ summary: 'Rendre un template avec des variables' })
  @ApiResponse({ status: 200, description: 'Template rendu', type: RenderedTemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  @ApiResponse({ status: 400, description: 'Le template n\'est pas actif' })
  async renderTemplate(@Body() renderTemplateDto: RenderTemplateDto): Promise<RenderedTemplateDto> {
    return await this.templateService.renderTemplate(renderTemplateDto);
  }

  @Post('render/:name')
  @ApiOperation({ summary: 'Rendre un template par nom avec des variables' })
  @ApiResponse({ status: 200, description: 'Template rendu', type: RenderedTemplateDto })
  @ApiResponse({ status: 404, description: 'Template non trouvé' })
  @ApiResponse({ status: 400, description: 'Le template n\'est pas actif' })
  async renderTemplateByName(
    @Param('name') name: string,
    @Body() variables: Record<string, any>,
    @Query('language') language?: string,
  ): Promise<RenderedTemplateDto> {
    return await this.templateService.renderTemplateByName(name, variables, language);
  }

  @Get('stats/overview')
  @ApiOperation({ summary: 'Récupérer les statistiques générales' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées' })
  async getStats(): Promise<any> {
    return await this.templateService.getStats();
  }

  @Get('categories')
  @ApiOperation({ summary: 'Récupérer toutes les catégories' })
  @ApiResponse({ status: 200, description: 'Catégories récupérées', type: [String] })
  async getCategories(): Promise<string[]> {
    return await this.templateService.getCategories();
  }

  @Get('languages')
  @ApiOperation({ summary: 'Récupérer toutes les langues' })
  @ApiResponse({ status: 200, description: 'Langues récupérées', type: [String] })
  async getLanguages(): Promise<string[]> {
    return await this.templateService.getLanguages();
  }
}
