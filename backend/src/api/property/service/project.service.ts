import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { ProjectRepository } from '../repository/project.repository';
import { ProjectMapper } from '../mapper/project.mapper';
import { ProjectDto, ProjectLightDto } from '../dto/response/project.dto';
import { CreateProjectDto } from '../dto/request/create-project.dto';
import { UpdateProjectDto } from '../dto/request/update-project.dto';
import { ProjectItemService } from './project-item.service';
import { MinioClientService } from 'src/common/storage/minio/minio.service';
import { Pager } from 'src/common/objects/pager';
import * as sharp from 'sharp';

@Injectable()
export class ProjectService {
  private readonly logger = new Logger(ProjectService.name);

  constructor(
    private readonly projectRepository: ProjectRepository,
    private readonly projectItemService: ProjectItemService,
    @Inject(MinioClientService)
    private minioService: MinioClientService,
  ) {}

  /**
   * Upload des photos du projet vers MinIO
   * @param images Array d'images en base64
   * @param projectName Nom du projet pour nommer les fichiers
   * @returns Array des URLs des images uploadées
   */
  private async handleProjectImageUploads(images: string[], projectName: string): Promise<string[]> {
    if (!images || images.length === 0) {
      return [];
    }

    this.logger.log(`Starting project photo upload process for ${images.length} images`);

    const uploadPromises = images.map(async (base64Image, index) => {
      const fileName = `project_${projectName.replace(/\s+/g, '_').toLowerCase()}_${index + 1}.jpg`;

      try {
        // Convertir base64 en buffer
        const fileBuffer = await this.minioService.getFileFromBase64(base64Image);

        // Optimiser l'image avec Sharp
        const optimizedBuffer = await sharp(fileBuffer)
          .resize(1200, 800, { fit: 'inside', withoutEnlargement: true })
          .jpeg({ quality: 90 })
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
        this.logger.log(`Project photo uploaded successfully: ${imageUrl}`);
        
        return imageUrl;
      } catch (error) {
        this.logger.error(`Error uploading project photo ${index + 1}:`, error);
        throw new BadRequestException(`Erreur lors de l'upload de la photo ${index + 1}`);
      }
    });

    const uploadResults = await Promise.all(uploadPromises);
    this.logger.log(`Project photo upload completed. ${uploadResults.length} photos uploaded`);

    return uploadResults;
  }

  async create(createProjectDto: CreateProjectDto): Promise<ProjectDto> {
    this.logger.log(
      `*** Project Creation Process started with data: ${JSON.stringify(createProjectDto)} ***`,
    );

    // Vérifier l'unicité du nom
    const existingProject = await this.projectRepository.findByNom(createProjectDto.nom);
    if (existingProject) {
      throw new ConflictException('Un projet avec ce nom existe déjà');
    }

    // Traiter les uploads d'images du projet
    const { contents, items: itemsDto, ...projectData } = createProjectDto;
    
    const photos = contents ? 
      await this.handleProjectImageUploads(contents, createProjectDto.nom) : [];

    // Créer les items du projet s'ils sont fournis
    let itemIds: string[] = [];
    if (itemsDto && itemsDto.length > 0) {
      const createdItems = await Promise.all(
        itemsDto.map(itemDto => this.projectItemService.create(itemDto))
      );
      itemIds = createdItems.map(item => item.id);
    }

    // Préparer les données pour la création
    const finalProjectData = {
      ...projectData,
      photos,
      items: itemIds,
    };

    const newProject = await this.projectRepository.create(finalProjectData);
    this.logger.log(`Project created successfully with ID: ${newProject.id}`);
    
    // Récupérer le projet avec les relations populées
    const populatedProject = await this.projectRepository.findOne(newProject.id);
    return ProjectMapper.toDto(populatedProject);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<{ data: ProjectDto[]; pager: Pager<ProjectDto> }> {
    this.logger.log(`Finding all projects - Page: ${page}, Limit: ${limit}, Search: ${search}`);

    let projects;
    let count;

    if (search) {
      projects = await this.projectRepository.search(search, page, limit);
      const allSearchResults = await this.projectRepository.search(search, 1, 1000);
      count = allSearchResults.length;
    } else {
      const query = { page, limit, enable: true };
      projects = await this.projectRepository.findAll(query, { createdAt: -1 });
      count = await this.projectRepository.count({ enable: true });
    }

    const projectDtos = ProjectMapper.toDtoArray(projects);
    const pager: Pager<ProjectDto> = {
      data: projectDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return { data: projectDtos, pager };
  }

  async findOne(id: string): Promise<ProjectDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const project = await this.projectRepository.findOne(id);
    if (!project || !project.enable) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }

    return ProjectMapper.toDto(project);
  }

  async findByNom(nom: string): Promise<ProjectDto> {
    const project = await this.projectRepository.findByNom(nom);
    if (!project || !project.enable) {
      throw new NotFoundException(`Projet avec le nom ${nom} non trouvé`);
    }

    return ProjectMapper.toDto(project);
  }

  async update(id: string, updateProjectDto: UpdateProjectDto): Promise<ProjectDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    // Vérifier que le projet existe
    const existingProject = await this.projectRepository.findOne(id);
    if (!existingProject) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }

    // Vérifier l'unicité du nom si modifié
    if (updateProjectDto.nom && updateProjectDto.nom !== existingProject.nom) {
      const projectWithSameName = await this.projectRepository.findByNom(updateProjectDto.nom);
      if (projectWithSameName) {
        throw new ConflictException('Un projet avec ce nom existe déjà');
      }
    }

    // Traiter les nouveaux uploads d'images
    const { contents, ...projectData } = updateProjectDto;
    
    let newPhotos: string[] = [];
    if (contents && contents.length > 0) {
      newPhotos = await this.handleProjectImageUploads(
        contents, 
        updateProjectDto.nom || existingProject.nom
      );
    }

    // Préparer les données de mise à jour
    const updateData = {
      ...projectData,
      ...(newPhotos.length > 0 && { photos: [...(existingProject.photos || []), ...newPhotos] }),
    };

    const updatedProject = await this.projectRepository.update(id, updateData);
    return ProjectMapper.toDto(updatedProject);
  }

  async addItem(projectId: string, itemId: string): Promise<ProjectDto> {
    if (!Types.ObjectId.isValid(projectId)) {
      throw new BadRequestException('Format d\'ID de projet invalide');
    }

    // Vérifier que le projet existe
    const project = await this.projectRepository.findOne(projectId);
    if (!project) {
      throw new NotFoundException(`Projet avec l'ID ${projectId} non trouvé`);
    }

    // Vérifier que l'item existe
    const item = await this.projectItemService.findOne(itemId);
    if (!item) {
      throw new NotFoundException(`Item avec l'ID ${itemId} non trouvé`);
    }

    const updatedProject = await this.projectRepository.addItem(projectId, itemId);
    return ProjectMapper.toDto(updatedProject);
  }

  async removeItem(projectId: string, itemId: string): Promise<ProjectDto> {
    if (!Types.ObjectId.isValid(projectId)) {
      throw new BadRequestException('Format d\'ID de projet invalide');
    }

    const updatedProject = await this.projectRepository.removeItem(projectId, itemId);
    if (!updatedProject) {
      throw new NotFoundException(`Projet avec l'ID ${projectId} non trouvé`);
    }

    return ProjectMapper.toDto(updatedProject);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const project = await this.projectRepository.findOne(id);
    if (!project) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }

    await this.projectRepository.remove(id);
    this.logger.log(`Project with ID ${id} has been disabled`);
  }

  async delete(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const project = await this.projectRepository.findOne(id);
    if (!project) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }

    await this.projectRepository.delete(id);
    this.logger.log(`Project with ID ${id} has been permanently deleted`);
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<ProjectLightDto[]> {
    const projects = await this.projectRepository.search(searchTerm, page, limit);
    return ProjectMapper.toLightDtoArray(projects);
  }

  async getStats(): Promise<any> {
    const total = await this.projectRepository.count({ enable: true });
    const totalDisabled = await this.projectRepository.count({ enable: false });
    
    return {
      total,
      enabled: total,
      disabled: totalDisabled,
      totalAll: total + totalDisabled,
    };
  }

  async findEnabled(): Promise<ProjectLightDto[]> {
    const projects = await this.projectRepository.findEnabled();
    return ProjectMapper.toLightDtoArray(projects);
  }
}
