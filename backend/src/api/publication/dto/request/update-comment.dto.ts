import { IsOptional, IsString, IsNumber, Min, Max, MaxLength, IsEnum } from 'class-validator';
import { CommentStatus } from '../../model/comment.model';

export class UpdateCommentDto {
  @IsOptional()
  @IsString()
  @MaxLength(1000, { message: 'Le commentaire ne peut pas dépasser 1000 caractères' })
  text?: string;

  @IsOptional()
  @IsNumber()
  @Min(1, { message: 'La note doit être entre 1 et 5' })
  @Max(5, { message: 'La note doit être entre 1 et 5' })
  rating?: number;

  @IsOptional()
  @IsEnum(CommentStatus)
  status?: CommentStatus;

  @IsOptional()
  @IsString()
  agentNotes?: string;

  @IsOptional()
  @IsString()
  rejectionReason?: string;
}

