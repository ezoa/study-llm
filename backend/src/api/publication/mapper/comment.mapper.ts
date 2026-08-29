import { plainToClass } from 'class-transformer';
import { CommentEntity } from '../../publication/model/comment.model';
import { CommentDto } from '../dto/response/comment.dto';
import { CommentWithPublicationDto } from '../dto/response/comment-with-publication.dto';

export class CommentMapper {
  static toDto(data: CommentEntity): CommentDto {
    return plainToClass(CommentDto, data, { excludeExtraneousValues: true });
  }

  static toDtoWithPublication(data: CommentEntity): CommentWithPublicationDto {
    return plainToClass(CommentWithPublicationDto, data, { excludeExtraneousValues: true });
  }

  static toDtoList(data: CommentEntity[]): CommentDto[] {
    return data.map(item => this.toDto(item));
  }

  static toDtoWithPublicationList(data: CommentEntity[]): CommentWithPublicationDto[] {
    return data.map(item => this.toDtoWithPublication(item));
  }
}

