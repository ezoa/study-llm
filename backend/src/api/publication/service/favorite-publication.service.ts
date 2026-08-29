import { Injectable, Logger, ConflictException, NotFoundException } from '@nestjs/common';
import { FavoriteRepository } from '../repository/favorite.repository';
import { FavoriteMapper } from '../mapper/favorite.mapper';
import { FavoriteWithPublicationDto } from '../dto/response/favorite-with-publication.dto';

@Injectable()
export class FavoritePublicationService {
  private readonly logger = new Logger(FavoritePublicationService.name);

  constructor(
    private readonly favoriteRepository: FavoriteRepository,
  ) {}

 

  async getUserFavorites(userId: string): Promise<FavoriteWithPublicationDto[]> {
    const favorites = await this.favoriteRepository.findByUser(userId);
    return FavoriteMapper.toDtoWithPublicationList(favorites);
  }

  async isFavorite(publicationId: string, userId: string): Promise<boolean> {
    const favorite = await this.favoriteRepository.findByUserAndPublication(userId, publicationId);
    return !!favorite;
  }

  async getFavoriteCount(userId: string): Promise<number> {
    return await this.favoriteRepository.countByUser(userId);
  }

  async getPublicationFavoriteCount(publicationId: string): Promise<number> {
    return await this.favoriteRepository.countByPublication(publicationId);
  }
}
