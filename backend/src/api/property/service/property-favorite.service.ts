import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { PropertyFavoriteRepository } from "../repository/property-favorite.repository";
import { PropertyFavoriteDto } from "../dto/response/property-favorite.dto";
import { PropertyFavoriteMapper } from "../mapper/property-favorite.mapper";

@Injectable()
export class PropertyFavoriteService {
  constructor(
    private readonly favoriteRepository: PropertyFavoriteRepository,
  ) {}

  async set(userId: string, propertyId: string): Promise<void> {
    const favorite = await this.favoriteRepository.findByUserId(userId);

    if (!favorite) {
      await this.favoriteRepository.create({
        user: userId,
        properties: [propertyId]
      });
    } else {
      if (favorite.properties.includes(propertyId)) {
        throw new ConflictException('Property already in favorites');
      }
      await this.favoriteRepository.update(favorite._id.toString(), {
        user: userId,
        properties: [...favorite.properties, propertyId]
      });
    }
  }

  async unset(userId: string, propertyId: string): Promise<void> {
    const favorite = await this.favoriteRepository.findByUserId(userId);

    if (!favorite) {
      throw new NotFoundException('Favorite not found');
    }
    favorite.properties.splice(favorite.properties.indexOf(propertyId),1);
    await this.favoriteRepository.update(favorite._id.toString(), {
      user: userId,
      properties: [...favorite.properties]
    });
    
  }

  async findByUser(userId: string): Promise<PropertyFavoriteDto> {
    return PropertyFavoriteMapper.toDto(await this.favoriteRepository.findByUserId(userId)) ;
  }



  


}
