import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PromoCodeService } from '../service/promo-code.service';
import { CreatePromoCodeDto } from '../dto/request/create-promo-code.dto';
import { UpdatePromoCodeDto } from '../dto/request/update-promo-code.dto';
import { ValidatePromoCodeDto } from '../dto/request/validate-promo-code.dto';
import { PromoCodeDto } from '../dto/response/promo-code.dto';
import { PromoCodeValidationDto } from '../dto/response/promo-code-validation.dto';
import { PromoCodeStatus } from '../model/promo-code.model';

@ApiTags('Promo Codes')
@Controller('promo-codes')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class PromoCodeController {
  constructor(private readonly promoCodeService: PromoCodeService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un nouveau code promo' })
  @ApiResponse({ status: 201, description: 'Code promo créé avec succès', type: PromoCodeDto })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  @ApiResponse({ status: 409, description: 'Code promo déjà existant' })
  async create(
    @Body() createPromoCodeDto: CreatePromoCodeDto,
    @Request() req: any,
  ): Promise<PromoCodeDto> {
    return await this.promoCodeService.create(createPromoCodeDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les codes promo' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Codes promo récupérés', type: [PromoCodeDto] })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<PromoCodeDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.promoCodeService.findAll(pageNum, limitNum);
  }

  @Get('active')
  @ApiOperation({ summary: 'Récupérer les codes promo actifs' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Codes promo actifs récupérés', type: [PromoCodeDto] })
  async findActive(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<PromoCodeDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.promoCodeService.findActive(pageNum, limitNum);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un code promo par ID' })
  @ApiResponse({ status: 200, description: 'Code promo récupéré', type: PromoCodeDto })
  @ApiResponse({ status: 404, description: 'Code promo non trouvé' })
  async findById(@Param('id') id: string): Promise<PromoCodeDto> {
    return await this.promoCodeService.findById(id);
  }

  @Get('code/:code')
  @ApiOperation({ summary: 'Récupérer un code promo par son code' })
  @ApiResponse({ status: 200, description: 'Code promo récupéré', type: PromoCodeDto })
  @ApiResponse({ status: 404, description: 'Code promo non trouvé' })
  async findByCode(@Param('code') code: string): Promise<PromoCodeDto> {
    return await this.promoCodeService.findByCode(code);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour un code promo' })
  @ApiResponse({ status: 200, description: 'Code promo mis à jour', type: PromoCodeDto })
  @ApiResponse({ status: 404, description: 'Code promo non trouvé' })
  async update(
    @Param('id') id: string,
    @Body() updatePromoCodeDto: UpdatePromoCodeDto,
  ): Promise<PromoCodeDto> {
    return await this.promoCodeService.update(id, updatePromoCodeDto);
  }

  @Put(':id/activate')
  @ApiOperation({ summary: 'Activer un code promo' })
  @ApiResponse({ status: 200, description: 'Code promo activé', type: PromoCodeDto })
  @ApiResponse({ status: 404, description: 'Code promo non trouvé' })
  async activate(@Param('id') id: string): Promise<PromoCodeDto> {
    return await this.promoCodeService.update(id, { status: PromoCodeStatus.ACTIVE });
  }

  @Put(':id/deactivate')
  @ApiOperation({ summary: 'Désactiver un code promo' })
  @ApiResponse({ status: 200, description: 'Code promo désactivé', type: PromoCodeDto })
  @ApiResponse({ status: 404, description: 'Code promo non trouvé' })
  async deactivate(@Param('id') id: string): Promise<PromoCodeDto> {
    return await this.promoCodeService.update(id, { status: PromoCodeStatus.INACTIVE });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un code promo' })
  @ApiResponse({ status: 204, description: 'Code promo supprimé' })
  @ApiResponse({ status: 404, description: 'Code promo non trouvé' })
  async delete(@Param('id') id: string): Promise<void> {
    return await this.promoCodeService.delete(id);
  }

  @Post('validate')
  @ApiOperation({ summary: 'Valider un code promo' })
  @ApiResponse({ status: 200, description: 'Code promo validé', type: PromoCodeValidationDto })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  async validateCode(
    @Body() validatePromoCodeDto: ValidatePromoCodeDto,
    @Request() req: any,
  ): Promise<PromoCodeValidationDto> {
    return await this.promoCodeService.validateCode(validatePromoCodeDto, req.user.id);
  }

  @Get('my-usage')
  @ApiOperation({ summary: 'Récupérer l\'historique d\'utilisation des codes promo par l\'utilisateur' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Historique d\'utilisation récupéré' })
  async getMyUsage(
    @Request() req: any,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<any[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.promoCodeService.getUsageByVisitor(req.user.id, pageNum, limitNum);
  }

  @Get(':id/usage')
  @ApiOperation({ summary: 'Récupérer l\'historique d\'utilisation d\'un code promo' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Historique d\'utilisation récupéré' })
  async getUsageByPromoCode(
    @Param('id') id: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<any[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.promoCodeService.getUsageByPromoCode(id, pageNum, limitNum);
  }

  @Get('stats/overview')
  @ApiOperation({ summary: 'Récupérer les statistiques globales des codes promo' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées' })
  async getStats(): Promise<any> {
    return await this.promoCodeService.getStats();
  }

  @Get(':id/stats')
  @ApiOperation({ summary: 'Récupérer les statistiques d\'un code promo' })
  @ApiResponse({ status: 200, description: 'Statistiques du code promo récupérées' })
  async getPromoCodeStats(@Param('id') id: string): Promise<any> {
    return await this.promoCodeService.getPromoCodeStats(id);
  }

  @Post('cleanup/expired')
  @ApiOperation({ summary: 'Nettoyer les codes promo expirés' })
  @ApiResponse({ status: 200, description: 'Codes promo expirés nettoyés' })
  async cleanupExpiredCodes(): Promise<{ cleanedCount: number }> {
    const cleanedCount = await this.promoCodeService.cleanupExpiredCodes();
    return { cleanedCount };
  }
}
