import { Injectable, Logger, ConflictException, NotFoundException } from '@nestjs/common';
import { FavoriteRepository } from '../repository/favorite.repository';
import { FavoriteMapper } from '../mapper/favorite.mapper';
import { CreateFavoriteDto } from '../dto/request/create-favorite.dto';
import { FavoriteDto } from '../dto/response/favorite.dto';
import { PublicationService } from './publication.service';
import { PublicationFinderService } from './publication-finder.service';

@Injectable()
export class FavoriteService {
  private readonly logger = new Logger(FavoriteService.name);

  constructor(
    private readonly favoriteRepository: FavoriteRepository,
    private readonly publicationService: PublicationService,
    private readonly publicationFinderService: PublicationFinderService,
  ) {}

  async addToFavorites(createFavoriteDto: CreateFavoriteDto, userId: string): Promise<FavoriteDto> {
    // Vérifier si la publication existe
    await this.publicationFinderService.findOne(createFavoriteDto.publication);

    // Vérifier si le favori existe déjà
    const existingFavorite = await this.favoriteRepository.findByUserAndPublication(
      userId,
      createFavoriteDto.publication,
    );

    if (existingFavorite) {
      throw new ConflictException('Publication already in favorites');
    }

    // Créer le favori
    const favorite = await this.favoriteRepository.create(createFavoriteDto, userId);
    
    // Incrémenter le compteur de favoris de la publication
    await this.publicationService.addToFavorites(createFavoriteDto.publication);

    this.logger.log(`Favorite added for user ${userId} and publication ${createFavoriteDto.publication}`);
    
    return FavoriteMapper.toDto(favorite);
  }

  async removeFromFavorites(publicationId: string, userId: string): Promise<void> {
    const favorite = await this.favoriteRepository.findByUserAndPublication(userId, publicationId);

    if (!favorite) {
      throw new NotFoundException('Favorite not found');
    }

    // Supprimer le favori
    await this.favoriteRepository.deleteByUserAndPublication(userId, publicationId);
    
    // Décrémenter le compteur de favoris de la publication
    await this.publicationService.removeFromFavorites(publicationId);

    this.logger.log(`Favorite removed for user ${userId} and publication ${publicationId}`);
  }



}
