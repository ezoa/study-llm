import { IsOptional, IsEnum, IsMongoId, IsNumber, Min, Max } from 'class-validator';
import { CommentStatus } from '../../../publication/model/comment.model';

export class CommentFiltersDto {
  @IsOptional()
  @IsEnum(CommentStatus)
  status?: CommentStatus;

  @IsOptional()
  @IsMongoId()
  publication?: string;

  @IsOptional()
  @IsMongoId()
  visitor?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  minRating?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  maxRating?: number;
}

