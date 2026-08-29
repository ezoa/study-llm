import { Injectable, Logger, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { PromoCodeRepository } from '../repository/promo-code.repository';
import { PromoCodeMapper } from '../mapper/promo-code.mapper';
import { CreatePromoCodeDto } from '../dto/request/create-promo-code.dto';
import { UpdatePromoCodeDto } from '../dto/request/update-promo-code.dto';
import { ValidatePromoCodeDto } from '../dto/request/validate-promo-code.dto';
import { PromoCodeDto } from '../dto/response/promo-code.dto';
import { PromoCodeValidationDto } from '../dto/response/promo-code-validation.dto';
import { PromoCodeType, PromoCodeStatus } from '../model/promo-code.model';
import { PublicationFinderService } from 'src/api/publication/service/publication-finder.service';

@Injectable()
export class PromoCodeService {
  private readonly logger = new Logger(PromoCodeService.name);

  constructor(
    private readonly promoCodeRepository: PromoCodeRepository,
    private readonly publicationFinderService: PublicationFinderService,
  ) {}

  async create(createPromoCodeDto: CreatePromoCodeDto, createdBy: string): Promise<PromoCodeDto> {
    // Vérifier si le code existe déjà
    const existingCode = await this.promoCodeRepository.findByCode(createPromoCodeDto.code);
    if (existingCode) {
      throw new ConflictException('Un code promo avec ce nom existe déjà');
    }

    // Vérifier les dates
    const validFrom = new Date(createPromoCodeDto.validFrom);
    const validUntil = new Date(createPromoCodeDto.validUntil);

    if (validFrom >= validUntil) {
      throw new BadRequestException('La date de début doit être antérieure à la date de fin');
    }

    // Vérifier la valeur selon le type
    if (createPromoCodeDto.type === PromoCodeType.PERCENTAGE && (createPromoCodeDto.value < 0 || createPromoCodeDto.value > 100)) {
      throw new BadRequestException('Le pourcentage doit être entre 0 et 100');
    }

    if (createPromoCodeDto.type === PromoCodeType.FIXED_AMOUNT && createPromoCodeDto.value < 0) {
      throw new BadRequestException('Le montant fixe doit être positif');
    }

    // Vérifier les publications si spécifiées
    if (createPromoCodeDto.applicablePublications && createPromoCodeDto.applicablePublications.length > 0) {
      for (const publicationId of createPromoCodeDto.applicablePublications) {
        await this.publicationFinderService.findOne(publicationId);
      }
    }

    const promoCode = await this.promoCodeRepository.create(createPromoCodeDto, createdBy);
    
    this.logger.log(`Promo code created: ${promoCode.code} by ${createdBy}`);
    
    return PromoCodeMapper.toDto(promoCode);
  }

  async findById(id: string): Promise<PromoCodeDto> {
    const promoCode = await this.promoCodeRepository.findById(id);

    if (!promoCode) {
      throw new NotFoundException(`Code promo avec l'ID ${id} non trouvé`);
    }

    return PromoCodeMapper.toDto(promoCode);
  }

  async findByCode(code: string): Promise<PromoCodeDto> {
    const promoCode = await this.promoCodeRepository.findByCode(code);

    if (!promoCode) {
      throw new NotFoundException(`Code promo ${code} non trouvé`);
    }

    return PromoCodeMapper.toDto(promoCode);
  }

  async findAll(page: number = 1, limit: number = 10): Promise<PromoCodeDto[]> {
    const promoCodes = await this.promoCodeRepository.findAll(page, limit);
    return PromoCodeMapper.toDtoList(promoCodes);
  }

  async findActive(page: number = 1, limit: number = 10): Promise<PromoCodeDto[]> {
    const promoCodes = await this.promoCodeRepository.findActive(page, limit);
    return PromoCodeMapper.toDtoList(promoCodes);
  }

  async update(id: string, updatePromoCodeDto: UpdatePromoCodeDto): Promise<PromoCodeDto> {
    const existingPromoCode = await this.promoCodeRepository.findById(id);

    if (!existingPromoCode) {
      throw new NotFoundException(`Code promo avec l'ID ${id} non trouvé`);
    }

    // Vérifier les dates si mises à jour
    if (updatePromoCodeDto.validFrom && updatePromoCodeDto.validUntil) {
      const validFrom = new Date(updatePromoCodeDto.validFrom);
      const validUntil = new Date(updatePromoCodeDto.validUntil);

      if (validFrom >= validUntil) {
        throw new BadRequestException('La date de début doit être antérieure à la date de fin');
      }
    }

    // Vérifier la valeur selon le type
    if (updatePromoCodeDto.type === PromoCodeType.PERCENTAGE && updatePromoCodeDto.value !== undefined) {
      if (updatePromoCodeDto.value < 0 || updatePromoCodeDto.value > 100) {
        throw new BadRequestException('Le pourcentage doit être entre 0 et 100');
      }
    }

    if (updatePromoCodeDto.type === PromoCodeType.FIXED_AMOUNT && updatePromoCodeDto.value !== undefined) {
      if (updatePromoCodeDto.value < 0) {
        throw new BadRequestException('Le montant fixe doit être positif');
      }
    }

    const updatedPromoCode = await this.promoCodeRepository.update(id, updatePromoCodeDto);

    if (!updatedPromoCode) {
      throw new NotFoundException(`Code promo avec l'ID ${id} non trouvé`);
    }

    this.logger.log(`Promo code updated: ${updatedPromoCode.code}`);
    
    return PromoCodeMapper.toDto(updatedPromoCode);
  }

  async delete(id: string): Promise<void> {
    const promoCode = await this.promoCodeRepository.findById(id);

    if (!promoCode) {
      throw new NotFoundException(`Code promo avec l'ID ${id} non trouvé`);
    }

    await this.promoCodeRepository.delete(id);
    this.logger.log(`Promo code deleted: ${promoCode.code}`);
  }

  async validateCode(validatePromoCodeDto: ValidatePromoCodeDto, visitorId: string): Promise<PromoCodeValidationDto> {
    const { code, publication, bookingAmount } = validatePromoCodeDto;

    // Trouver le code promo actif
    const promoCode = await this.promoCodeRepository.findActiveByCode(code);

    if (!promoCode) {
      return PromoCodeMapper.toValidationDto({
        isValid: false,
        originalAmount: bookingAmount,
        discountAmount: 0,
        finalAmount: bookingAmount,
        message: 'Code promo invalide ou expiré'
      });
    }

    // Vérifier si le visiteur a déjà utilisé ce code
    const hasUsed = await this.promoCodeRepository.checkVisitorUsage(promoCode.id, visitorId);
    if (hasUsed) {
      return PromoCodeMapper.toValidationDto({
        isValid: false,
        originalAmount: bookingAmount,
        discountAmount: 0,
        finalAmount: bookingAmount,
        message: 'Vous avez déjà utilisé ce code promo'
      });
    }

    // Vérifier le nombre d'utilisations
    if (promoCode.currentUses >= promoCode.maxUses) {
      return PromoCodeMapper.toValidationDto({
        isValid: false,
        originalAmount: bookingAmount,
        discountAmount: 0,
        finalAmount: bookingAmount,
        message: 'Ce code promo a atteint sa limite d\'utilisations'
      });
    }

    // Vérifier si c'est réservé aux nouveaux visiteurs
    if (promoCode.isFirstTimeOnly) {
      const isFirstTime = await this.promoCodeRepository.checkFirstTimeVisitor(visitorId);
      if (!isFirstTime) {
        return PromoCodeMapper.toValidationDto({
          isValid: false,
          originalAmount: bookingAmount,
          discountAmount: 0,
          finalAmount: bookingAmount,
          message: 'Ce code promo est réservé aux nouveaux visiteurs'
        });
      }
    }

    // Vérifier les publications éligibles
    if (promoCode.applicablePublications && promoCode.applicablePublications.length > 0) {
      const isEligible = promoCode.applicablePublications.some(pubId => pubId.toString() === publication);
      if (!isEligible) {
        return PromoCodeMapper.toValidationDto({
          isValid: false,
          originalAmount: bookingAmount,
          discountAmount: 0,
          finalAmount: bookingAmount,
          message: 'Ce code promo ne s\'applique pas à cette publication'
        });
      }
    }

    // Vérifier les visiteurs éligibles
    if (promoCode.applicableVisitors && promoCode.applicableVisitors.length > 0) {
      const isEligible = promoCode.applicableVisitors.some(visitor => visitor.toString() === visitorId);
      if (!isEligible) {
        return PromoCodeMapper.toValidationDto({
          isValid: false,
          originalAmount: bookingAmount,
          discountAmount: 0,
          finalAmount: bookingAmount,
          message: 'Ce code promo ne s\'applique pas à votre compte'
        });
      }
    }

    // Vérifier le montant minimum
    if (promoCode.minimumBookingValue && bookingAmount < promoCode.minimumBookingValue) {
      return PromoCodeMapper.toValidationDto({
        isValid: false,
        originalAmount: bookingAmount,
        discountAmount: 0,
        finalAmount: bookingAmount,
        message: `Montant minimum requis: ${promoCode.minimumBookingValue}€`
      });
    }

    // Calculer la réduction
    let discountAmount = 0;
    let finalAmount = bookingAmount;

    switch (promoCode.type) {
      case PromoCodeType.PERCENTAGE:
        discountAmount = (bookingAmount * promoCode.value) / 100;
        break;
      case PromoCodeType.FIXED_AMOUNT:
        discountAmount = promoCode.value;
        break;
      case PromoCodeType.FREE_VISIT:
        discountAmount = bookingAmount; // Visite gratuite
        break;
    }

    // Appliquer le montant maximum de réduction
    if (promoCode.maximumDiscount && discountAmount > promoCode.maximumDiscount) {
      discountAmount = promoCode.maximumDiscount;
    }

    // S'assurer que la réduction ne dépasse pas le montant de la réservation
    if (discountAmount > bookingAmount) {
      discountAmount = bookingAmount;
    }

    finalAmount = bookingAmount - discountAmount;

    return PromoCodeMapper.toValidationDto({
      isValid: true,
      promoCode,
      originalAmount: bookingAmount,
      discountAmount,
      finalAmount,
      message: `Code promo valide ! Réduction de ${discountAmount}€ appliquée`
    });
  }

  async applyCode(promoCodeId: string, bookingId: string, visitorId: string, visitorName: string, visitorEmail: string, originalAmount: number, discountAmount: number, finalAmount: number): Promise<void> {
    const promoCode = await this.promoCodeRepository.findById(promoCodeId);

    if (!promoCode) {
      throw new NotFoundException('Code promo non trouvé');
    }

    // Incrémenter l'utilisation
    await this.promoCodeRepository.incrementUsage(promoCodeId);

    // Créer l'enregistrement d'utilisation
    await this.promoCodeRepository.createUsage({
      promoCodeId,
      bookingId,
      visitorId,
      originalAmount,
      discountAmount,
      finalAmount,
      promoCodeName: promoCode.name,
      promoCodeType: promoCode.type,
      promoCodeValue: promoCode.value,
      visitorName,
      visitorEmail,
    });

    this.logger.log(`Promo code applied: ${promoCode.code} for booking ${bookingId}`);
  }

  async getStats(): Promise<any> {
    return await this.promoCodeRepository.getStats();
  }

  async getPromoCodeStats(promoCodeId: string): Promise<any> {
    return await this.promoCodeRepository.getPromoCodeStats(promoCodeId);
  }

  async getUsageByVisitor(visitorId: string, page: number = 1, limit: number = 10): Promise<any[]> {
    return await this.promoCodeRepository.getUsageByVisitor(visitorId, page, limit);
  }

  async getUsageByPromoCode(promoCodeId: string, page: number = 1, limit: number = 10): Promise<any[]> {
    return await this.promoCodeRepository.getUsageByPromoCode(promoCodeId, page, limit);
  }

  async cleanupExpiredCodes(): Promise<number> {
    const cleanedCount = await this.promoCodeRepository.cleanupExpiredCodes();
    this.logger.log(`Cleaned up ${cleanedCount} expired promo codes`);
    return cleanedCount;
  }
}
