import { BadRequestException, ConflictException, Injectable, NotFoundException, Logger, OnApplicationBootstrap  } from "@nestjs/common";

import { Types } from "mongoose";
import { CreateOfferDto } from "../dto/request/create-offer.dto";
import { OfferRepository } from "../repository/offer.repository";
import { OfferMapper } from "../mapper/offer.mapper";
import { OfferDto } from "../dto/response/offer.dto";

@Injectable()
export class OfferService implements OnApplicationBootstrap {
  private readonly logger = new Logger(OfferService.name);
  constructor(
    private readonly offerRepository: OfferRepository,
  ) {}

  onApplicationBootstrap() {
    this.createSystemOffer();
  }


  async findSystem(): Promise<OfferDto> {
    this.logger.log(` Get System Offer `);
    const systemOffer = await this.offerRepository.findSystemOffer();
    return OfferMapper.toDto(systemOffer);
  }

  async createSystemOffer() {
    this.logger.log(` --- Init system Offer for new owner/agents --  `);
    const systemOffer = await this.offerRepository.findSystemOffer()
    if (!systemOffer) {
      this.logger.log(` System offer does not exist, create new one ... `);
      const result = await this.offerRepository.create({
        price: 0,
        cooldownPeriodInDays:30,
        durationValidityDays: 30,
        hideAnnounceOnPlanTermination: true,
        description: "Offre de bienvenue pour les nouveaux agents",
        publicationNumber: 5,
        title: "Pack Akwaba",
        system : true,
      });
      this.logger.log(` System offer : ${JSON.stringify(result)}. `);
      
    }

    this.logger.log(` System offer checkup finished`);

  }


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
