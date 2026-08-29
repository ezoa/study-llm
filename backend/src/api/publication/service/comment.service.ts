import { Injectable, Logger, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { CommentRepository } from '../repository/comment.repository';
import { CommentMapper } from '../mapper/comment.mapper';
import { CreateCommentDto } from '../dto/request/create-comment.dto';
import { UpdateCommentDto } from '../dto/request/update-comment.dto';
import { CommentFiltersDto } from '../dto/request/comment-filters.dto';
import { CommentDto } from '../dto/response/comment.dto';
import { CommentStatus } from '../model/comment.model';
import { CommentWithPublicationDto } from '../dto/response/comment-with-publication.dto';
import { PublicationFinderService } from './publication-finder.service';

@Injectable()
export class CommentService {
  private readonly logger = new Logger(CommentService.name);

  constructor(
    private readonly commentRepository: CommentRepository,
    private readonly publicationService: PublicationFinderService,
  ) {}

  async create(createCommentDto: CreateCommentDto, visitorId: string, visitorName: string, visitorEmail: string): Promise<CommentDto> {
    // Vérifier si la publication existe
    await this.publicationService.findOne(createCommentDto.publication);

    // Vérifier si le visiteur a déjà commenté cette publication
    const existingComment = await this.commentRepository.findByVisitorAndPublication(
      visitorId,
      createCommentDto.publication,
    );

    if (existingComment) {
      throw new ConflictException('Vous avez déjà commenté cette publication');
    }

    // Créer le commentaire
    const comment = await this.commentRepository.create(
      createCommentDto,
      visitorId,
      visitorName,
      visitorEmail,
    );
    
    this.logger.log(`Comment created for visitor ${visitorId} and publication ${createCommentDto.publication}`);
    
    return CommentMapper.toDto(comment);
  }

  async findById(id: string): Promise<CommentWithPublicationDto> {
    const comment = await this.commentRepository.findByIdWithPublication(id);

    if (!comment) {
      throw new NotFoundException(`Commentaire avec l'ID ${id} non trouvé`);
    }

    return CommentMapper.toDtoWithPublication(comment);
  }

  async findByPublication(publicationId: string, page: number = 1, limit: number = 10): Promise<CommentWithPublicationDto[]> {
    const comments = await this.commentRepository.findByPublication(publicationId, page, limit);
    return CommentMapper.toDtoWithPublicationList(comments);
  }

  async findByVisitor(visitorId: string, page: number = 1, limit: number = 10): Promise<CommentWithPublicationDto[]> {
    const comments = await this.commentRepository.findByVisitor(visitorId, page, limit);
    return CommentMapper.toDtoWithPublicationList(comments);
  }

  async findByFilters(filters: CommentFiltersDto, page: number = 1, limit: number = 10): Promise<CommentWithPublicationDto[]> {
    const comments = await this.commentRepository.findByFilters(filters, page, limit);
    return CommentMapper.toDtoWithPublicationList(comments);
  }

  async update(id: string, updateCommentDto: UpdateCommentDto): Promise<CommentDto> {
    const existingComment = await this.commentRepository.findById(id);

    if (!existingComment) {
      throw new NotFoundException(`Commentaire avec l'ID ${id} non trouvé`);
    }

    // Mettre à jour le commentaire
    const updatedComment = await this.commentRepository.update(id, updateCommentDto);

    if (!updatedComment) {
      throw new NotFoundException(`Commentaire avec l'ID ${id} non trouvé`);
    }

    this.logger.log(`Comment ${id} updated`);
    
    return CommentMapper.toDto(updatedComment);
  }

  async approve(id: string, agentNotes?: string): Promise<CommentDto> {
    const updateData: UpdateCommentDto = {
      status: CommentStatus.APPROVED,
      agentNotes,
    };

    return await this.update(id, updateData);
  }

  async reject(id: string, rejectionReason: string, agentNotes?: string): Promise<CommentDto> {
    const updateData: UpdateCommentDto = {
      status: CommentStatus.REJECTED,
      rejectionReason,
      agentNotes,
    };

    return await this.update(id, updateData);
  }

  async delete(id: string): Promise<void> {
    const comment = await this.commentRepository.findById(id);

    if (!comment) {
      throw new NotFoundException(`Commentaire avec l'ID ${id} non trouvé`);
    }

    await this.commentRepository.delete(id);
    this.logger.log(`Comment ${id} deleted`);
  }

  async getVisitorCommentsCount(visitorId: string): Promise<number> {
    return await this.commentRepository.countByVisitor(visitorId);
  }

  async getPublicationCommentsCount(publicationId: string): Promise<number> {
    return await this.commentRepository.countByPublication(publicationId);
  }

  async getAverageRating(publicationId: string): Promise<number> {
    return await this.commentRepository.getAverageRating(publicationId);
  }

  async getRatingDistribution(publicationId: string): Promise<any> {
    return await this.commentRepository.getRatingDistribution(publicationId);
  }

  async getStats(): Promise<any> {
    return await this.commentRepository.getStats();
  }

  async getPendingComments(page: number = 1, limit: number = 10): Promise<CommentWithPublicationDto[]> {
    const comments = await this.commentRepository.getPendingComments(page, limit);
    return CommentMapper.toDtoWithPublicationList(comments);
  }

  async getPublicationStats(publicationId: string): Promise<any> {
    const [count, averageRating, ratingDistribution] = await Promise.all([
      this.commentRepository.countByPublication(publicationId),
      this.commentRepository.getAverageRating(publicationId),
      this.commentRepository.getRatingDistribution(publicationId),
    ]);

    return {
      totalComments: count,
      averageRating,
      ratingDistribution,
    };
  }

  async hasVisitorCommented(visitorId: string, publicationId: string): Promise<boolean> {
    const comment = await this.commentRepository.findByVisitorAndPublication(visitorId, publicationId);
    return !!comment;
  }
}

