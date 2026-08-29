import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { PublicationRepository } from '../repository/publication.repository';
import { PublicationMapper } from '../mapper/publication.mapper';
import { PublicationDto, PublicationLightDto } from '../dto/response/publication.dto';
import { CreatePublicationDto } from '../dto/request/create-publication.dto';
import { UpdatePublicationDto } from '../dto/request/update-publication.dto';
import { PublicationType } from '../model/publication.model';
import { Pager } from 'src/common/objects/pager';

// Import des services externes (optionnels pour les snapshots)
import { PropertyService } from '../../property/service/property.service';
import { ProjectService } from '../../property/service/project.service';
import { AgentService } from '../../agent/service/agent.service';
import { AgencyService } from '../../agent/service/agency.service';
import { FavoritePublicationService } from './favorite-publication.service';
import { CommentService } from './comment.service';

// Import des objets snapshot
import { PropertySnapshotObject } from '../object/property-snapshot.object';
import { ProjectSnapshotObject } from '../object/project-snapshot.object';
import { AgentObject } from '../object/agent.object';
import { AgencyObject } from '../object/agency.object';

@Injectable()
export class PublicationService {
  private readonly logger = new Logger(PublicationService.name);

  constructor(
    private readonly publicationRepository: PublicationRepository,
    private readonly propertyService: PropertyService,
    private readonly projectService: ProjectService,
    private readonly agentService: AgentService,
    private readonly agencyService: AgencyService,
 
    private readonly favoriteService: FavoritePublicationService,
    private readonly commentService: CommentService,
  ) {}

  /**
   * Créer un snapshot de propriété
   */
  private async createPropertySnapshot(propertyId: string): Promise<PropertySnapshotObject> {
    try {
      const property = await this.propertyService.findOne(null, propertyId);
      
      return {
        id: property.id,
        nom: property.nom,
        description: property.description,
        thumbnails: property.thumbnails || [],
        typePropriete: {
          id: property.typePropriete.id,
          nom: property.typePropriete.nom,
          description: property.typePropriete.description
        },
        localisation: property.localisation.formattedAddress,
        nombreChambres: property.nombreChambres,
        nombreSallesBain: property.nombreSallesBain,
        surfaceHabitable: property.surfaceHabitable,
        contientPiscine: property.contientPiscine,
        nombreVues: property.nombreVues || 0,
        createdAt: property.createdAt
      };
    } catch (error) {
      this.logger.error(`Error creating property snapshot for ID ${propertyId}:`, error);
      throw new NotFoundException(`Propriété avec l'ID ${propertyId} non trouvée`);
    }
  }

  /**
   * Créer un snapshot de projet
   */
  private async createProjectSnapshot(projectId: string): Promise<ProjectSnapshotObject> {
    try {
      const project = await this.projectService.findOne(projectId);
      
      return {
        id: project.id,
        nom: project.nom,
        description: project.description,
        thumbnails: project.photos || [],
        itemsCount: project.items?.length || 0,
        createdAt: project.createdAt
      };
    } catch (error) {
      this.logger.error(`Error creating project snapshot for ID ${projectId}:`, error);
      throw new NotFoundException(`Projet avec l'ID ${projectId} non trouvé`);
    }
  }

  /**
   * Créer un objet agent
   */
  private async createAgentObject(agentId: string): Promise<AgentObject> {
    try {
      const agent = await this.agentService.findOne(agentId);
      
      return {
        id: agent.id,
        nom: agent.nom,
        prenom: agent.prenom,
        email: agent.email,
        phone: agent.phone,
        enable: agent.enable
      };
    } catch (error) {
      this.logger.error(`Error creating agent object for ID ${agentId}:`, error);
      throw new NotFoundException(`Agent avec l'ID ${agentId} non trouvé`);
    }
  }

  /**
   * Créer un objet agence (optionnel)
   */
  private async createAgencyObject(agencyId?: string): Promise<AgencyObject | undefined> {
    if (!agencyId) return undefined;
    
    try {
      const agency = await this.agencyService.findOne(agencyId);
      
      return {
        id: agency.id,
        nom: agency.nom,
        description: agency.description,
        logo: agency.logo,
        email: agency.email,
        phone: agency.phone,
        enable: agency.enable
      };
    } catch (error) {
      this.logger.error(`Error creating agency object for ID ${agencyId}:`, error);
      throw new NotFoundException(`Agence avec l'ID ${agencyId} non trouvée`);
    }
  }

  async create(createPublicationDto: CreatePublicationDto): Promise<PublicationDto> {
    this.logger.log(
      `*** Publication Creation Process started with data: ${JSON.stringify(createPublicationDto)} ***`,
    );

    // Validation : soit property soit projet, pas les deux
    if (createPublicationDto.propertyId && createPublicationDto.projetImmobilierId) {
      throw new BadRequestException('Une publication ne peut pas avoir à la fois une propriété et un projet immobilier');
    }

    if (!createPublicationDto.propertyId && !createPublicationDto.projetImmobilierId) {
      throw new BadRequestException('Une publication doit avoir soit une propriété soit un projet immobilier');
    }

    // Créer les snapshots et objets
    const propertySnapshot = createPublicationDto.propertyId 
      ? await this.createPropertySnapshot(createPublicationDto.propertyId)
      : undefined;

    const projectSnapshot = createPublicationDto.projetImmobilierId
      ? await this.createProjectSnapshot(createPublicationDto.projetImmobilierId)
      : undefined;

    const agentObject = await this.createAgentObject(createPublicationDto.agentId);
    const agencyObject = await this.createAgencyObject(createPublicationDto.agencyId);

    // Préparer les données pour la création
    const publicationData = {
      property: propertySnapshot,
      projetImmobilier: projectSnapshot,
      agent: agentObject,
      agency: agencyObject,
      prix: createPublicationDto.prix,
      modeFacturation: createPublicationDto.modeFacturation,
      type: createPublicationDto.type,
      enable: createPublicationDto.enable ?? true,
      featured: createPublicationDto.featured ?? false,
      priority: createPublicationDto.priority ?? 0,
      tags: createPublicationDto.tags ?? [],
      nombreVues: 0,
      nombreFavoris: 0,
      nombreContacts: 0,
    };

    const newPublication = await this.publicationRepository.create(publicationData);
    this.logger.log(`Publication created successfully with ID: ${newPublication.id}`);
    
    return PublicationMapper.toDto(newPublication);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
    type?: PublicationType,
    minPrice?: number,
    maxPrice?: number,
    tags?: string[],
    agentId?: string,
    agencyId?: string,
    featured?: boolean,
  ): Promise<{ data: PublicationDto[]; pager: Pager<PublicationDto> }> {
    this.logger.log(`Finding all publications - Page: ${page}, Limit: ${limit}`);

    let publications;
    let count;

    // Construction du filtre
    const filters: any = { enable: true };
    
    if (type) filters.type = type;
    if (agentId) filters['agent.id'] = agentId;
    if (agencyId) filters['agency.id'] = agencyId;
    if (featured !== undefined) filters.featured = featured;
    
    if (minPrice !== undefined || maxPrice !== undefined) {
      filters.prix = {};
      if (minPrice !== undefined) filters.prix.$gte = minPrice;
      if (maxPrice !== undefined) filters.prix.$lte = maxPrice;
    }

    if (tags && tags.length > 0) {
      filters.tags = { $in: tags };
    }

    if (search) {
      publications = await this.publicationRepository.search(search, page, limit);
      const allSearchResults = await this.publicationRepository.search(search, 1, 1000);
      count = allSearchResults.length;
    } else {
      const query = { page, limit, ...filters };
      publications = await this.publicationRepository.findAll(query);
      count = await this.publicationRepository.count(filters);
    }

    const publicationDtos = PublicationMapper.toDtoArray(publications);
    const pager: Pager<PublicationDto> = {
      data: publicationDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return { data: publicationDtos, pager };
  }

 
  async update(id: string, updatePublicationDto: UpdatePublicationDto): Promise<PublicationDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const existingPublication = await this.publicationRepository.findOne(id);
    if (!existingPublication) {
      throw new NotFoundException(`Publication avec l'ID ${id} non trouvée`);
    }

    const updatedPublication = await this.publicationRepository.update(id, updatePublicationDto);
    return PublicationMapper.toDto(updatedPublication);
  }

  async incrementViews(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    await this.publicationRepository.incrementViews(id);
    this.logger.log(`Views incremented for publication ${id}`);
  }

  async addToFavorites(id: string): Promise<void> {
    await this.publicationRepository.incrementFavorites(id);
    this.logger.log(`Favorites incremented for publication ${id}`);
  }

  async removeFromFavorites(id: string): Promise<void> {
    await this.publicationRepository.decrementFavorites(id);
    this.logger.log(`Favorites decremented for publication ${id}`);
  }

  async isFavoriteForUser(publicationId: string, userId: string): Promise<boolean> {
    return await this.favoriteService.isFavorite(publicationId, userId);
  }

 

  async getPublicationCommentsCount(publicationId: string): Promise<number> {
    return await this.commentService.getPublicationCommentsCount(publicationId);
  }

  async getPublicationAverageRating(publicationId: string): Promise<number> {
    return await this.commentService.getAverageRating(publicationId);
  }

  async getPublicationCommentsStats(publicationId: string): Promise<any> {
    return await this.commentService.getPublicationStats(publicationId);
  }

  async incrementContacts(id: string): Promise<void> {
    await this.publicationRepository.incrementContacts(id);
    this.logger.log(`Contacts incremented for publication ${id}`);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const publication = await this.publicationRepository.findOne(id);
    if (!publication) {
      throw new NotFoundException(`Publication avec l'ID ${id} non trouvée`);
    }

    await this.publicationRepository.remove(id);
    this.logger.log(`Publication with ID ${id} has been disabled`);
  }

  async delete(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const publication = await this.publicationRepository.findOne(id);
    if (!publication) {
      throw new NotFoundException(`Publication avec l'ID ${id} non trouvée`);
    }

    await this.publicationRepository.delete(id);
    this.logger.log(`Publication with ID ${id} has been permanently deleted`);
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<PublicationLightDto[]> {
    const publications = await this.publicationRepository.search(searchTerm, page, limit);
    return PublicationMapper.toLightDtoArray(publications);
  }

  async getStats(): Promise<any> {
    return await this.publicationRepository.getGlobalStats();
  }

  async getStatsByAgent(agentId: string): Promise<any> {
    return await this.publicationRepository.getStatsByAgent(agentId);
  }

  async getStatsByAgency(agencyId: string): Promise<any> {
    return await this.publicationRepository.getStatsByAgency(agencyId);
  }

  async findEnabled(): Promise<PublicationLightDto[]> {
    const publications = await this.publicationRepository.findEnabled();
    return PublicationMapper.toLightDtoArray(publications);
  }
}
