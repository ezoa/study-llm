import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { FavoriteService } from '../service/favorite.service';
import { CreateFavoriteDto } from '../dto/request/create-favorite.dto';
import { FavoriteDto } from '../dto/response/favorite.dto';
import { FavoriteWithPublicationDto } from '../dto/response/favorite-with-publication.dto';
import { AuthGuard } from '@nestjs/passport';
import { FavoritePublicationService } from '../service/favorite-publication.service';

@ApiTags('Favorites')
@Controller('favorites')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService ,
    private readonly favoritePublicationService: FavoritePublicationService
  ) {}

  @Post()
  @ApiOperation({ summary: 'Add a publication to favorites' })
  @ApiResponse({ status: 201, description: 'Publication added to favorites', type: FavoriteDto })
  @ApiResponse({ status: 409, description: 'Publication already in favorites' })
  async addToFavorites(
    @Body() createFavoriteDto: CreateFavoriteDto,
    @Request() req: any,
  ): Promise<FavoriteDto> {
    return await this.favoriteService.addToFavorites(createFavoriteDto, req.user.id);
  }

  @Delete(':publicationId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove a publication from favorites' })
  @ApiResponse({ status: 204, description: 'Publication removed from favorites' })
  @ApiResponse({ status: 404, description: 'Favorite not found' })
  async removeFromFavorites(
    @Param('publicationId') publicationId: string,
    @Request() req: any,
  ): Promise<void> {
    return await this.favoriteService.removeFromFavorites(publicationId, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get user favorites' })
  @ApiResponse({ status: 200, description: 'User favorites retrieved', type: [FavoriteWithPublicationDto] })
  async getUserFavorites(@Request() req: any): Promise<FavoriteWithPublicationDto[]> {
    return await this.favoritePublicationService.getUserFavorites(req.user.id);
  }

  @Get('count')
  @ApiOperation({ summary: 'Get user favorite count' })
  @ApiResponse({ status: 200, description: 'User favorite count retrieved' })
  async getFavoriteCount(@Request() req: any): Promise<{ count: number }> {
    const count = await this.favoritePublicationService.getFavoriteCount(req.user.id);
    return { count };
  }

  @Get(':publicationId/check')
  @ApiOperation({ summary: 'Check if publication is in user favorites' })
  @ApiResponse({ status: 200, description: 'Favorite status checked' })
  async isFavorite(
    @Param('publicationId') publicationId: string,
    @Request() req: any,
  ): Promise<{ isFavorite: boolean }> {
    const isFavorite = await this.favoritePublicationService.isFavorite(publicationId, req.user.id);
    return { isFavorite };
  }

  @Get(':publicationId/count')
  @ApiOperation({ summary: 'Get publication favorite count' })
  @ApiResponse({ status: 200, description: 'Publication favorite count retrieved' })
  async getPublicationFavoriteCount(
    @Param('publicationId') publicationId: string,
  ): Promise<{ count: number }> {
    const count = await this.favoritePublicationService.getPublicationFavoriteCount(publicationId);
    return { count };
  }
}
