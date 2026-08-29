import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { ProjectItemRepository } from '../repository/project-item.repository';
import { ProjectItemMapper } from '../mapper/project-item.mapper';
import { ProjectItemDto, ProjectItemLightDto } from '../dto/response/project-item.dto';
import { CreateProjectItemDto } from '../dto/request/create-project-item.dto';
import { UpdateProjectItemDto } from '../dto/request/update-project-item.dto';
import { PropertyTypeService } from './property-type.service';
import { MinioClientService } from 'src/common/storage/minio/minio.service';
import { Pager } from 'src/common/objects/pager';
import * as sharp from 'sharp';

@Injectable()
export class ProjectItemService {
  private readonly logger = new Logger(ProjectItemService.name);

  constructor(
    private readonly projectItemRepository: ProjectItemRepository,
    private readonly propertyTypeService: PropertyTypeService,
    @Inject(MinioClientService)
    private minioService: MinioClientService,
  ) {}

  /**
   * Upload des images (photos ou plans) vers MinIO
   * @param images Array d'images en base64
   * @param itemName Nom de l'item pour nommer les fichiers
   * @param type Type d'image (photo ou plan)
   * @returns Array des URLs des images uploadées
   */
  private async handleImageUploads(
    images: string[],
    itemName: string,
    type: 'photo' | 'plan'
  ): Promise<string[]> {
    if (!images || images.length === 0) {
      return [];
    }

    this.logger.log(`Starting ${type} upload process for ${images.length} images`);

    const uploadPromises = images.map(async (base64Image, index) => {
      const fileName = `project_item_${itemName.replace(/\s+/g, '_').toLowerCase()}_${type}_${index + 1}.jpg`;

      try {
        // Convertir base64 en buffer
        const fileBuffer = await this.minioService.getFileFromBase64(base64Image);

        // Optimiser l'image avec Sharp
        const optimizedBuffer = await sharp(fileBuffer)
          .resize(800, 600, { fit: 'inside', withoutEnlargement: true })
          .jpeg({ quality: 85 })
          .toBuffer();

        // Créer l'objet BufferedFile pour MinIO
        const bufferedFile = {
          fieldname: 'file',
          buffer: optimizedBuffer,
          originalname: fileName,
          encoding: '7bit',
          mimetype: 'image/jpeg' as const,
          size: optimizedBuffer.length
        };

        // Upload vers MinIO
        const imageUrl = await this.minioService.upload(bufferedFile);
        this.logger.log(`${type} uploaded successfully: ${imageUrl}`);
        
        return imageUrl;
      } catch (error) {
        this.logger.error(`Error uploading ${type} ${index + 1}:`, error);
        throw new BadRequestException(`Erreur lors de l'upload de l'image ${type} ${index + 1}`);
      }
    });

    const uploadResults = await Promise.all(uploadPromises);
    this.logger.log(`${type} upload completed. ${uploadResults.length} images uploaded`);

    return uploadResults;
  }

  async create(createProjectItemDto: CreateProjectItemDto): Promise<ProjectItemDto> {
    this.logger.log(
      `*** Project Item Creation Process started with data: ${JSON.stringify(createProjectItemDto)} ***`,
    );

    // Vérifier que le type de propriété existe
    const propertyType = await this.propertyTypeService.findOne(createProjectItemDto.typePropriete);
    if (!propertyType) {
      throw new NotFoundException('Type de propriété non trouvé');
    }

    // Traiter les uploads d'images
    const { contents_photos, contents_plans, ...itemData } = createProjectItemDto;
    
    const photos = contents_photos ? 
      await this.handleImageUploads(contents_photos, createProjectItemDto.description, 'photo') : [];
    
    const plans = contents_plans ? 
      await this.handleImageUploads(contents_plans, createProjectItemDto.description, 'plan') : [];

    // Préparer les données pour la création
    const finalItemData = {
      ...itemData,
      photos,
      plans,
      typePropriete: propertyType,
    };

    const newItem = await this.projectItemRepository.create(finalItemData);
    this.logger.log(`Project item created successfully with ID: ${newItem.id}`);
    
    return ProjectItemMapper.toDto(newItem);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<{ data: ProjectItemDto[]; pager: Pager<ProjectItemDto> }> {
    this.logger.log(`Finding all project items - Page: ${page}, Limit: ${limit}, Search: ${search}`);

    let items;
    let count;

    if (search) {
      items = await this.projectItemRepository.search(search, page, limit);
      const allSearchResults = await this.projectItemRepository.search(search, 1, 1000);
      count = allSearchResults.length;
    } else {
      const query = { page, limit, enable: true };
      items = await this.projectItemRepository.findAll(query, { createdAt: -1 });
      count = await this.projectItemRepository.count({ enable: true });
    }

    const itemDtos = ProjectItemMapper.toDtoArray(items);
    const pager: Pager<ProjectItemDto> = {
      data: itemDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return { data: itemDtos, pager };
  }

  async findOne(id: string): Promise<ProjectItemDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const item = await this.projectItemRepository.findOne(id);
    if (!item || !item.enable) {
      throw new NotFoundException(`Item de projet avec l'ID ${id} non trouvé`);
    }

    return ProjectItemMapper.toDto(item);
  }

  async findByType(typeId: string): Promise<ProjectItemDto[]> {
    const items = await this.projectItemRepository.findByType(typeId);
    return ProjectItemMapper.toDtoArray(items);
  }

  async update(id: string, updateProjectItemDto: UpdateProjectItemDto): Promise<ProjectItemDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    // Vérifier que l'item existe
    const existingItem = await this.projectItemRepository.findOne(id);
    if (!existingItem) {
      throw new NotFoundException(`Item de projet avec l'ID ${id} non trouvé`);
    }

    // Vérifier le type de propriété si modifié
    if (updateProjectItemDto.typePropriete) {
      const propertyType = await this.propertyTypeService.findOne(updateProjectItemDto.typePropriete);
      if (!propertyType) {
        throw new NotFoundException('Type de propriété non trouvé');
      }
    }

    // Traiter les nouveaux uploads d'images
    const { contents_photos, contents_plans, ...itemData } = updateProjectItemDto;
    
    let newPhotos: string[] = [];
    let newPlans: string[] = [];

    if (contents_photos && contents_photos.length > 0) {
      newPhotos = await this.handleImageUploads(
        contents_photos, 
        updateProjectItemDto.description || existingItem.description, 
        'photo'
      );
    }

    if (contents_plans && contents_plans.length > 0) {
      newPlans = await this.handleImageUploads(
        contents_plans, 
        updateProjectItemDto.description || existingItem.description, 
        'plan'
      );
    }

    // Préparer les données de mise à jour
    const updateData = {
      ...itemData,
      ...(newPhotos.length > 0 && { photos: [...(existingItem.photos || []), ...newPhotos] }),
      ...(newPlans.length > 0 && { plans: [...(existingItem.plans || []), ...newPlans] }),
    };

    const updatedItem = await this.projectItemRepository.update(id, updateData);
    return ProjectItemMapper.toDto(updatedItem);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const item = await this.projectItemRepository.findOne(id);
    if (!item) {
      throw new NotFoundException(`Item de projet avec l'ID ${id} non trouvé`);
    }

    await this.projectItemRepository.remove(id);
    this.logger.log(`Project item with ID ${id} has been disabled`);
  }

  async delete(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const item = await this.projectItemRepository.findOne(id);
    if (!item) {
      throw new NotFoundException(`Item de projet avec l'ID ${id} non trouvé`);
    }

    await this.projectItemRepository.delete(id);
    this.logger.log(`Project item with ID ${id} has been permanently deleted`);
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<ProjectItemLightDto[]> {
    const items = await this.projectItemRepository.search(searchTerm, page, limit);
    return ProjectItemMapper.toLightDtoArray(items);
  }

  async getStats(): Promise<any> {
    const total = await this.projectItemRepository.count({ enable: true });
    const totalDisabled = await this.projectItemRepository.count({ enable: false });
    
    return {
      total,
      enabled: total,
      disabled: totalDisabled,
      totalAll: total + totalDisabled,
    };
  }
}
