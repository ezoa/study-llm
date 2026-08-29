import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { CommentService } from '../../publication/service/comment.service';
import { CreateCommentDto } from '../dto/request/create-comment.dto';
import { UpdateCommentDto } from '../../publication/dto/request/update-comment.dto';
import { CommentFiltersDto } from '../dto/request/comment-filters.dto';
import { CommentDto } from '../../publication/dto/response/comment.dto';
import { CommentWithPublicationDto } from '../../publication/dto/response/comment-with-publication.dto';
import { CommentStatus } from '../../publication/model/comment.model';

@ApiTags('Comments')
@Controller('comments')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un nouveau commentaire' })
  @ApiResponse({ status: 201, description: 'Commentaire créé avec succès', type: CommentDto })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  @ApiResponse({ status: 409, description: 'Commentaire déjà existant pour cette publication' })
  async create(
    @Body() createCommentDto: CreateCommentDto,
    @Request() req: any,
  ): Promise<CommentDto> {
    // Récupérer les informations du visiteur depuis le token JWT
    const visitorName = `${req.user.prenoms} ${req.user.nom}`;
    const visitorEmail = req.user.email;
    
    return await this.commentService.create(createCommentDto, req.user.id, visitorName, visitorEmail);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer les commentaires avec filtres' })
  @ApiQuery({ name: 'status', required: false, enum: CommentStatus })
  @ApiQuery({ name: 'publication', required: false, type: String })
  @ApiQuery({ name: 'visitor', required: false, type: String })
  @ApiQuery({ name: 'minRating', required: false, type: Number })
  @ApiQuery({ name: 'maxRating', required: false, type: Number })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Commentaires récupérés', type: [CommentWithPublicationDto] })
  async findByFilters(
    @Query() filters: CommentFiltersDto,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<CommentWithPublicationDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.commentService.findByFilters(filters, pageNum, limitNum);
  }

  @Get('my-comments')
  @ApiOperation({ summary: 'Récupérer les commentaires de l\'utilisateur connecté' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Commentaires récupérés', type: [CommentWithPublicationDto] })
  async getMyComments(
    @Request() req: any,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<CommentWithPublicationDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.commentService.findByVisitor(req.user.id, pageNum, limitNum);
  }

  @Get('publication/:publicationId')
  @ApiOperation({ summary: 'Récupérer les commentaires d\'une publication' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Commentaires récupérés', type: [CommentWithPublicationDto] })
  async getPublicationComments(
    @Param('publicationId') publicationId: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<CommentWithPublicationDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.commentService.findByPublication(publicationId, pageNum, limitNum);
  }

  @Get('publication/:publicationId/stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des commentaires d\'une publication' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées' })
  async getPublicationStats(@Param('publicationId') publicationId: string): Promise<any> {
    return await this.commentService.getPublicationStats(publicationId);
  }

  @Get('publication/:publicationId/check')
  @ApiOperation({ summary: 'Vérifier si l\'utilisateur a déjà commenté cette publication' })
  @ApiResponse({ status: 200, description: 'Statut vérifié' })
  async checkIfCommented(
    @Param('publicationId') publicationId: string,
    @Request() req: any,
  ): Promise<{ hasCommented: boolean }> {
    const hasCommented = await this.commentService.hasVisitorCommented(req.user.id, publicationId);
    return { hasCommented };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un commentaire par ID' })
  @ApiResponse({ status: 200, description: 'Commentaire récupéré', type: CommentWithPublicationDto })
  @ApiResponse({ status: 404, description: 'Commentaire non trouvé' })
  async findById(@Param('id') id: string): Promise<CommentWithPublicationDto> {
    return await this.commentService.findById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour un commentaire' })
  @ApiResponse({ status: 200, description: 'Commentaire mis à jour', type: CommentDto })
  @ApiResponse({ status: 404, description: 'Commentaire non trouvé' })
  async update(
    @Param('id') id: string,
    @Body() updateCommentDto: UpdateCommentDto,
  ): Promise<CommentDto> {
    return await this.commentService.update(id, updateCommentDto);
  }

  @Put(':id/approve')
  @ApiOperation({ summary: 'Approuver un commentaire' })
  @ApiResponse({ status: 200, description: 'Commentaire approuvé', type: CommentDto })
  @ApiResponse({ status: 404, description: 'Commentaire non trouvé' })
  async approve(
    @Param('id') id: string,
    @Body('agentNotes') agentNotes?: string,
  ): Promise<CommentDto> {
    return await this.commentService.approve(id, agentNotes);
  }

  @Put(':id/reject')
  @ApiOperation({ summary: 'Rejeter un commentaire' })
  @ApiResponse({ status: 200, description: 'Commentaire rejeté', type: CommentDto })
  @ApiResponse({ status: 404, description: 'Commentaire non trouvé' })
  async reject(
    @Param('id') id: string,
    @Body('rejectionReason') rejectionReason: string,
    @Body('agentNotes') agentNotes?: string,
  ): Promise<CommentDto> {
    return await this.commentService.reject(id, rejectionReason, agentNotes);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un commentaire' })
  @ApiResponse({ status: 204, description: 'Commentaire supprimé' })
  @ApiResponse({ status: 404, description: 'Commentaire non trouvé' })
  async delete(@Param('id') id: string): Promise<void> {
    return await this.commentService.delete(id);
  }

  @Get('stats/overview')
  @ApiOperation({ summary: 'Récupérer les statistiques globales des commentaires' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées' })
  async getStats(): Promise<any> {
    return await this.commentService.getStats();
  }

  @Get('pending')
  @ApiOperation({ summary: 'Récupérer les commentaires en attente de modération' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Commentaires en attente récupérés', type: [CommentWithPublicationDto] })
  async getPendingComments(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<CommentWithPublicationDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.commentService.getPendingComments(pageNum, limitNum);
  }

  @Get('count/my-comments')
  @ApiOperation({ summary: 'Récupérer le nombre de commentaires de l\'utilisateur connecté' })
  @ApiResponse({ status: 200, description: 'Nombre de commentaires récupéré' })
  async getMyCommentsCount(@Request() req: any): Promise<{ count: number }> {
    const count = await this.commentService.getVisitorCommentsCount(req.user.id);
    return { count };
  }

  @Get('count/publication/:publicationId')
  @ApiOperation({ summary: 'Récupérer le nombre de commentaires d\'une publication' })
  @ApiResponse({ status: 200, description: 'Nombre de commentaires récupéré' })
  async getPublicationCommentsCount(@Param('publicationId') publicationId: string): Promise<{ count: number }> {
    const count = await this.commentService.getPublicationCommentsCount(publicationId);
    return { count };
  }

  @Get('rating/publication/:publicationId')
  @ApiOperation({ summary: 'Récupérer la note moyenne d\'une publication' })
  @ApiResponse({ status: 200, description: 'Note moyenne récupérée' })
  async getAverageRating(@Param('publicationId') publicationId: string): Promise<{ averageRating: number }> {
    const averageRating = await this.commentService.getAverageRating(publicationId);
    return { averageRating };
  }

  @Get('rating/distribution/:publicationId')
  @ApiOperation({ summary: 'Récupérer la distribution des notes d\'une publication' })
  @ApiResponse({ status: 200, description: 'Distribution des notes récupérée' })
  async getRatingDistribution(@Param('publicationId') publicationId: string): Promise<any> {
    return await this.commentService.getRatingDistribution(publicationId);
  }
}

