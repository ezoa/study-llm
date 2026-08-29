import { Expose, Transform, Type } from 'class-transformer';
import { CommentStatus } from '../../model/comment.model';
import { PublicationDto } from './publication.dto';

export class CommentWithPublicationDto {
  @Expose()
  @Transform(({ obj }) => obj._id?.toString())
  id: string;

  @Expose()
  text: string;

  @Expose()
  rating: number;

  @Expose()
  status: CommentStatus;

  @Expose()
  @Transform(({ obj }) => obj.visitor?.toString())
  visitor: string;

  @Expose()
  @Type(() => PublicationDto)
  publication: PublicationDto;

  @Expose()
  visitorName: string;

  @Expose()
  visitorEmail: string;

  @Expose()
  agentNotes: string;

  @Expose()
  approvedAt: Date;

  @Expose()
  rejectedAt: Date;

  @Expose()
  rejectionReason: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}

