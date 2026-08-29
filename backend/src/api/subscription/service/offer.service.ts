import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { Types } from "mongoose";
import { CreateOfferDto } from "../dto/request/create-offer.dto";
import { OfferRepository } from "../repository/offer.repository";
import { OfferMapper } from "../mapper/offer.mapper";
import { OfferDto } from "../dto/response/offer.dto";

@Injectable()
export class OfferService {
  constructor(
    private readonly offerRepository: OfferRepository,
  ) {}

  async create(createOfferDto: CreateOfferDto): Promise<OfferDto> {
    const existingProperty = await this.offerRepository.findByTitle(createOfferDto.title);
    if (existingProperty) {
      throw new ConflictException('Offer already exists');
    }
    return OfferMapper.toDto(await this.offerRepository.create(createOfferDto));
  }

  async findAll(): Promise<OfferDto[]> {
    return (await this.offerRepository.findAll()).map(item => OfferMapper.toDto(item));
  }

  async findOne(id: string): Promise<OfferDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.offerRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`Offer with ID ${id} not found`);
    }
    return OfferMapper.toDto(user);
  }



  
  async update(id: string, updateAmnetyDto: CreateOfferDto): Promise<OfferDto> {
    const amnety = await this.findOne(id);

    if (updateAmnetyDto.title && updateAmnetyDto.title !== amnety.title) {
      const existingAmnety = await this.offerRepository.findByTitle(updateAmnetyDto.title);
      if (existingAmnety) {
        throw new ConflictException('Offer already exists');
      }
    }

    return  OfferMapper.toDto(await this.offerRepository.update(id, updateAmnetyDto));
  }
  

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    
    await this.findOne(id);
    await this.offerRepository.remove(id);
  }


}
