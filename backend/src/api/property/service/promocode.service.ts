import { Injectable, NotFoundException, BadRequestException, ConflictException } from "@nestjs/common";
import { Types } from "mongoose";
import { CreatePromoCodeDto } from "../dto/request/create-promocode.dto";
import { PromoCodeRepository } from "../repository/promocode.repository";
import { PromoCodeDto } from "../dto/response/promocode.dto";
import { PromoCodeMapper } from "../mapper/promocode.mapper";

@Injectable()
export class PromoCodeService {
  constructor(private readonly promoCodeRepository: PromoCodeRepository) {}

  async create(createPromoCodeDto: CreatePromoCodeDto): Promise<PromoCodeDto> {
    const existingPromoCode = await this.promoCodeRepository.findByCode(createPromoCodeDto.code);
    if (existingPromoCode) {
      throw new ConflictException("Promo code already exists");
    }
    const promoCode = await this.promoCodeRepository.create(createPromoCodeDto);
    return PromoCodeMapper.toDto(promoCode); 
  }

  async findAll(): Promise<PromoCodeDto[]> {
    const promoCodes = await this.promoCodeRepository.findAll();
    return promoCodes.map((promoCode) => PromoCodeMapper.toDto(promoCode));
  }

  async findOne(id: string): Promise<PromoCodeDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID format");
    }

    const promoCode = await this.promoCodeRepository.findOne(id);
    if (!promoCode || !promoCode.enable ) {
      throw new NotFoundException("Promo code not found");
    }
    return PromoCodeMapper.toDto(promoCode); 
  }




  async update(id: string, updatePromoCodeDto: CreatePromoCodeDto): Promise<PromoCodeDto> {
    const promocode = await this.findOne(id);

    if (updatePromoCodeDto.code && updatePromoCodeDto.code !== promocode.code) {
      const existingPromoCode = await this.promoCodeRepository.findByCode(updatePromoCodeDto.code);
      if (existingPromoCode) {
        throw new ConflictException("Promo code already exists");
      }
    }
    const updatedPromoCode = await this.promoCodeRepository.update(id, updatePromoCodeDto);
    return PromoCodeMapper.toDto(updatedPromoCode); 
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.promoCodeRepository.remove(id);
  }
}
