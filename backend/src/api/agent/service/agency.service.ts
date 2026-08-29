import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { AgencyRepository } from '../repository/agency.repository';
import { AgencyMapper } from '../mapper/agency.mapper';
import { AgencyDto, AgencyLightDto } from '../dto/response/agency.dto';
import { CreateAgencyDto } from '../dto/request/create-agency.dto';
import { UpdateAgencyDto } from '../dto/request/update-agency.dto';
import { Pager } from 'src/common/objects/pager';
import { MinioClientService } from 'src/common/storage/minio/minio.service';
import * as sharp from 'sharp';

@Injectable()
export class AgencyService {
  private readonly logger = new Logger(AgencyService.name);

  constructor(
    private readonly agencyRepository: AgencyRepository,
    @Inject(MinioClientService)
    private minioService: MinioClientService,
  ) {}

  /**
   * Upload une image en base64 vers MinIO
   * @param base64Image Image en base64
   * @param fileName Nom du fichier
   * @param agencyNom Nom de l'agence pour le préfixe
   * @returns URL de l'image uploadée
   */
  private async uploadImage(base64Image: string, fileName: string, agencyNom: string): Promise<string> {
    try {
      // Convertir base64 en buffer
      const fileBuffer = await this.minioService.getFileFromBase64(base64Image);

      // Optimiser l'image avec Sharp
      const optimizedBuffer = await sharp(fileBuffer)
        .resize(800, 600, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 85 })
        .toBuffer();

      // Construire le nom du fichier avec préfixe agence
      const finalFileName = `agency_${agencyNom.replace(/\s+/g, '_').toLowerCase()}_${fileName}`;

      // Créer l'objet BufferedFile pour MinIO
      const bufferedFile = {
        fieldname: 'file',
        buffer: optimizedBuffer,
        originalname: finalFileName,
        encoding: '7bit',
        mimetype: 'image/jpeg' as const,
        size: optimizedBuffer.length
      };

      // Upload vers MinIO
      const imageUrl = await this.minioService.upload(bufferedFile);
      this.logger.log(`Image uploaded successfully: ${imageUrl}`);
      
      return imageUrl;
    } catch (error) {
      this.logger.error(`Error uploading image ${fileName}:`, error);
      throw new BadRequestException(`Erreur lors de l'upload de l'image ${fileName}`);
    }
  }

  /**
   * Traite les images base64 (logo et bannière) et les upload vers MinIO
   * @param createAgencyDto DTO contenant les images base64
   * @returns Objet avec les URLs des images uploadées
   */
  private async handleImageUploads(
    agencyData: CreateAgencyDto | UpdateAgencyDto,
    agencyNom: string
  ): Promise<{ logo?: string; banniere?: string }> {
    const result: { logo?: string; banniere?: string } = {};

    // Upload du logo si fourni
    if ('logo_base64' in agencyData && agencyData.logo_base64) {
      result.logo = await this.uploadImage(
        agencyData.logo_base64, 
        'logo.jpg', 
        agencyNom
      );
    }

    // Upload de la bannière si fournie
    if ('banniere_base64' in agencyData && agencyData.banniere_base64) {
      result.banniere = await this.uploadImage(
        agencyData.banniere_base64, 
        'banniere.jpg', 
        agencyNom
      );
    }

    return result;
  }

  async create(createAgencyDto: CreateAgencyDto): Promise<AgencyDto> {
    this.logger.log(
      `*** Agency Creation Process started with data: ${JSON.stringify(createAgencyDto)} ***`,
    );

    // Vérifier si l'email existe déjà
    const existingAgencyByEmail = await this.agencyRepository.findByEmail(
      createAgencyDto.email,
    );
    if (existingAgencyByEmail) {
      throw new ConflictException('Une agence avec cet email existe déjà');
    }

    // Vérifier si le téléphone existe déjà
    const existingAgencyByPhone = await this.agencyRepository.findByPhone(
      createAgencyDto.phone,
    );
    if (existingAgencyByPhone) {
      throw new ConflictException('Une agence avec ce numéro de téléphone existe déjà');
    }

    // Vérifier si le nom existe déjà
    const existingAgencyByNom = await this.agencyRepository.findByNom(
      createAgencyDto.nom,
    );
    if (existingAgencyByNom) {
      throw new ConflictException('Une agence avec ce nom existe déjà');
    }

    // Traiter les uploads d'images
    const imageUrls = await this.handleImageUploads(createAgencyDto, createAgencyDto.nom);

    // Préparer les données pour la création
    const agencyData = {
      ...createAgencyDto,
      logo: imageUrls.logo,
      banniere: imageUrls.banniere,
    };

    // Supprimer les champs base64 du DTO car ils ne doivent pas être sauvés en DB
    delete (agencyData as any).logo_base64;
    delete (agencyData as any).banniere_base64;

    const newAgency = await this.agencyRepository.create(agencyData);
    this.logger.log(`Agency created successfully with ID: ${newAgency.id}`);
    
    return AgencyMapper.toDto(newAgency);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<{ data: AgencyDto[]; pager: Pager<AgencyDto> }> {
    this.logger.log(`Finding all agencies - Page: ${page}, Limit: ${limit}, Search: ${search}`);

    let agencies;
    let count;

    if (search) {
      agencies = await this.agencyRepository.search(search, page, limit);
      // Pour la recherche, on compte manuellement (simplification)
      const allSearchResults = await this.agencyRepository.search(search, 1, 1000);
      count = allSearchResults.length;
    } else {
      const query = { page, limit, enable: true };
      agencies = await this.agencyRepository.findAll(query, { createdAt: -1 });
      count = await this.agencyRepository.count({ enable: true });
    }

    const agencyDtos = AgencyMapper.toDtoArray(agencies);
    const pager: Pager<AgencyDto> = {
      data: agencyDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return { data: agencyDtos, pager };
  }

  async findOne(id: string): Promise<AgencyDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const agency = await this.agencyRepository.findOne(id);
    if (!agency || !agency.enable) {
      throw new NotFoundException(`Agence avec l'ID ${id} non trouvée`);
    }

    return AgencyMapper.toDto(agency);
  }

  async findByEmail(email: string): Promise<AgencyDto> {
    const agency = await this.agencyRepository.findByEmail(email);
    if (!agency || !agency.enable) {
      throw new NotFoundException(`Agence avec l'email ${email} non trouvée`);
    }

    return AgencyMapper.toDto(agency);
  }

  async findByNom(nom: string): Promise<AgencyDto> {
    const agency = await this.agencyRepository.findByNom(nom);
    if (!agency || !agency.enable) {
      throw new NotFoundException(`Agence avec le nom ${nom} non trouvée`);
    }

    return AgencyMapper.toDto(agency);
  }

  async update(id: string, updateAgencyDto: UpdateAgencyDto): Promise<AgencyDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    // Vérifier que l'agence existe
    const existingAgency = await this.agencyRepository.findOne(id);
    if (!existingAgency) {
      throw new NotFoundException(`Agence avec l'ID ${id} non trouvée`);
    }

    // Vérifier l'unicité de l'email si modifié
    if (updateAgencyDto.email && updateAgencyDto.email !== existingAgency.email) {
      const agencyWithSameEmail = await this.agencyRepository.findByEmail(updateAgencyDto.email);
      if (agencyWithSameEmail) {
        throw new ConflictException('Une agence avec cet email existe déjà');
      }
    }

    // Vérifier l'unicité du téléphone si modifié
    if (updateAgencyDto.phone && updateAgencyDto.phone !== existingAgency.phone) {
      const agencyWithSamePhone = await this.agencyRepository.findByPhone(updateAgencyDto.phone);
      if (agencyWithSamePhone) {
        throw new ConflictException('Une agence avec ce numéro de téléphone existe déjà');
      }
    }

    // Vérifier l'unicité du nom si modifié
    if (updateAgencyDto.nom && updateAgencyDto.nom !== existingAgency.nom) {
      const agencyWithSameNom = await this.agencyRepository.findByNom(updateAgencyDto.nom);
      if (agencyWithSameNom) {
        throw new ConflictException('Une agence avec ce nom existe déjà');
      }
    }

    // Traiter les uploads d'images si fournis
    const agencyNom = updateAgencyDto.nom || existingAgency.nom;
    const imageUrls = await this.handleImageUploads(updateAgencyDto, agencyNom);

    // Préparer les données de mise à jour
    const updateData = {
      ...updateAgencyDto,
      ...(imageUrls.logo && { logo: imageUrls.logo }),
      ...(imageUrls.banniere && { banniere: imageUrls.banniere }),
    };

    // Supprimer les champs base64 du DTO car ils ne doivent pas être sauvés en DB
    delete (updateData as any).logo_base64;
    delete (updateData as any).banniere_base64;

    const updatedAgency = await this.agencyRepository.update(id, updateData);
    return AgencyMapper.toDto(updatedAgency);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const agency = await this.agencyRepository.findOne(id);
    if (!agency) {
      throw new NotFoundException(`Agence avec l'ID ${id} non trouvée`);
    }

    await this.agencyRepository.remove(id);
    this.logger.log(`Agency with ID ${id} has been disabled`);
  }

  async delete(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const agency = await this.agencyRepository.findOne(id);
    if (!agency) {
      throw new NotFoundException(`Agence avec l'ID ${id} non trouvée`);
    }

    await this.agencyRepository.delete(id);
    this.logger.log(`Agency with ID ${id} has been permanently deleted`);
  }

  async getStats(): Promise<any> {
    const total = await this.agencyRepository.count({ enable: true });
    const totalDisabled = await this.agencyRepository.count({ enable: false });
    
    return {
      total,
      enabled: total,
      disabled: totalDisabled,
      totalAll: total + totalDisabled,
    };
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<AgencyLightDto[]> {
    const agencies = await this.agencyRepository.search(searchTerm, page, limit);
    return AgencyMapper.toLightDtoArray(agencies);
  }

  async findEnabled(): Promise<AgencyDto[]> {
    const agencies = await this.agencyRepository.findEnabled();
    return AgencyMapper.toDtoArray(agencies);
  }
}