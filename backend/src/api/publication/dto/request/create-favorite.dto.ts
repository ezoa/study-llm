import { IsMongoId, IsNotEmpty } from 'class-validator';

export class CreateFavoriteDto {
  @IsNotEmpty()
  @IsMongoId()
  publication: string;
}
