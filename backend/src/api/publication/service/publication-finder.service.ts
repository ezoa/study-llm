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
import { PublicationType } from '../model/publication.model';





@Injectable()
export class PublicationFinderService {
  private readonly logger = new Logger(PublicationFinderService.name);

  constructor(
    private readonly publicationRepository: PublicationRepository,
  ) {}


  async findOne(id: string): Promise<PublicationDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const publication = await this.publicationRepository.findOne(id);
    if (!publication || !publication.enable) {
      throw new NotFoundException(`Publication avec l'ID ${id} non trouvée`);
    }

    return PublicationMapper.toDto(publication);
  }

  async findByAgent(agentId: string, page: number = 1, limit: number = 10): Promise<PublicationLightDto[]> {
    const publications = await this.publicationRepository.findByAgent(agentId, page, limit);
    return PublicationMapper.toLightDtoArray(publications);
  }

  async findByAgency(agencyId: string, page: number = 1, limit: number = 10): Promise<PublicationLightDto[]> {
    const publications = await this.publicationRepository.findByAgency(agencyId, page, limit);
    return PublicationMapper.toLightDtoArray(publications);
  }

  async findByType(type: PublicationType, page: number = 1, limit: number = 10): Promise<PublicationLightDto[]> {
    const publications = await this.publicationRepository.findByType(type, page, limit);
    return PublicationMapper.toLightDtoArray(publications);
  }

  async findFeatured(limit: number = 10): Promise<PublicationLightDto[]> {
    const publications = await this.publicationRepository.findFeatured(limit);
    return PublicationMapper.toLightDtoArray(publications);
  }

  async findEnabled(): Promise<PublicationLightDto[]> {
    const publications = await this.publicationRepository.findEnabled();
    return PublicationMapper.toLightDtoArray(publications);
  }
}
