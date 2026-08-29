import { Expose, Transform } from 'class-transformer';

export class FavoriteDto {
  @Expose()
  @Transform(({ obj }) => obj._id?.toString())
  id: string;

  @Expose()
  @Transform(({ obj }) => obj.user?.toString())
  user: string;

  @Expose()
  @Transform(({ obj }) => obj.publication?.toString())
  publication: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
