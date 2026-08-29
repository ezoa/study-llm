import { Expose, Transform, Type } from 'class-transformer';
import { PublicationDto } from './publication.dto';

export class FavoriteWithPublicationDto {
  @Expose()
  @Transform(({ obj }) => obj._id?.toString())
  id: string;

  @Expose()
  @Transform(({ obj }) => obj.user?.toString())
  user: string;

  @Expose()
  @Type(() => PublicationDto)
  publication: PublicationDto;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
