import { plainToClass } from 'class-transformer';
import { FavoriteEntity } from '../model/favorite.model';
import { FavoriteDto } from '../../publication/dto/response/favorite.dto';
import { FavoriteWithPublicationDto } from '../../publication/dto/response/favorite-with-publication.dto';

export class FavoriteMapper {
  static toDto(data: FavoriteEntity): FavoriteDto {
    return plainToClass(FavoriteDto, data, { excludeExtraneousValues: true });
  }

  static toDtoWithPublication(data: FavoriteEntity): FavoriteWithPublicationDto {
    return plainToClass(FavoriteWithPublicationDto, data, { excludeExtraneousValues: true });
  }

  static toDtoList(data: FavoriteEntity[]): FavoriteDto[] {
    return data.map(item => this.toDto(item));
  }

  static toDtoWithPublicationList(data: FavoriteEntity[]): FavoriteWithPublicationDto[] {
    return data.map(item => this.toDtoWithPublication(item));
  }
}
