import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { Types } from "mongoose";
import { CreateOfferTypeDto } from "../dto/request/create-offer-type.dto";
import { OfferTypeRepository } from "../repository/offer-type.repository";
import { OfferTypeMapper } from "../mapper/offer-type.mapper";
import { OfferTypeDto } from "../dto/response/offer-type.dto";

@Injectable()
export class OfferTypeService {
  constructor(
    private readonly offerTypeRepository: OfferTypeRepository,
  ) {}

  async create(createOfferTypeDto: CreateOfferTypeDto): Promise<OfferTypeDto> {
    const existingOfferType = await this.offerTypeRepository.findByTitle(createOfferTypeDto.title);
    if (existingOfferType) {
      throw new ConflictException('Offer type already exists');
    }
    return OfferTypeMapper.toDto(await this.offerTypeRepository.create(createOfferTypeDto));
  }

  async findAll(): Promise<OfferTypeDto[]> {
    return (await this.offerTypeRepository.findAll()).map(item => OfferTypeMapper.toDto(item));
  }

  async findOne(id: string): Promise<OfferTypeDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const offerType = await this.offerTypeRepository.findOne(id);
    if (!offerType || !offerType.enable) {
      throw new NotFoundException(`Offer type with ID ${id} not found`);
    }
    return OfferTypeMapper.toDto(offerType);
  }

  async update(id: string, updateOfferTypeDto: CreateOfferTypeDto): Promise<OfferTypeDto> {
    const offerType = await this.findOne(id);

    if (updateOfferTypeDto.title && updateOfferTypeDto.title !== offerType.title) {
      const existingOfferType = await this.offerTypeRepository.findByTitle(updateOfferTypeDto.title);
      if (existingOfferType) {
        throw new ConflictException('Offer type already exists');
      }
    }

    return OfferTypeMapper.toDto(await this.offerTypeRepository.update(id, updateOfferTypeDto));
  }

  async remove(id: string): Promise<void> {
  
    await this.findOne(id);
    await this.offerTypeRepository.remove(id);
  }
}