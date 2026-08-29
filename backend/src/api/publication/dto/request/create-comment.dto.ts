import { IsMongoId, IsNotEmpty, IsString, IsNumber, Min, Max, MaxLength } from 'class-validator';

export class CreateCommentDto {
  @IsNotEmpty()
  @IsMongoId()
  publication: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(1000, { message: 'Le commentaire ne peut pas dépasser 1000 caractères' })
  text: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1, { message: 'La note doit être entre 1 et 5' })
  @Max(5, { message: 'La note doit être entre 1 et 5' })
  rating: number;
}

