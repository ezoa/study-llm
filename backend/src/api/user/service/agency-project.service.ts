import {
  Injectable,
  ConflictException,
  BadRequestException,
  NotFoundException,
  Logger,
  Inject,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { AgencyProjectRepository } from '../repository/agency-project.repository';
import { CreateAgencyProjectDto } from '../dto/request/create-agency-project.dto';
import { AgencyProjectDto } from '../dto/response/agency-project.dto';
import { AgencyProjectMapper } from '../mapper/agency-project.mapper';
import { MinioClientService } from 'src/common/storage/minio/minio.service';
import { getFileSize } from 'src/common/helper/functions.helper';
import sharp from 'sharp';

@Injectable()
export class AgencyProjectService {
    private readonly logger = new Logger(AgencyProjectService.name);
  constructor(
    private readonly agencyProjectRepository: AgencyProjectRepository,
    @Inject(MinioClientService)
    private minioService: MinioClientService,
  ) {}

  async create(
    createAgencyProjectDto: CreateAgencyProjectDto,
  ): Promise<AgencyProjectDto> {
    // Vérification de l'unicité du titre si nécessaire
    const existingProject = await this.agencyProjectRepository.findByTitle(
      createAgencyProjectDto.title,
    );
    if (existingProject && existingProject.length > 0) {
      throw new ConflictException('A project with this title already exists');
    }
    let urlsObject ;
    if (createAgencyProjectDto.contents && createAgencyProjectDto.contents.length > 0) {
        urlsObject = await this.handleFiles(createAgencyProjectDto.contents, createAgencyProjectDto.title);
        delete createAgencyProjectDto.contents
    }
   

    const project = await this.agencyProjectRepository.create(
      createAgencyProjectDto, urlsObject
    );
    return AgencyProjectMapper.toDto(project);
  }

  async findAll(agencyId?: string): Promise<AgencyProjectDto[]> {
    const projects = await this.agencyProjectRepository.findAll(agencyId);
    return projects.map((project) => AgencyProjectMapper.toDto(project));
  }

  async findOne(id: string): Promise<AgencyProjectDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const project = await this.agencyProjectRepository.findOne(id);
    if (!project || !project.enable) {
      throw new NotFoundException('Project not found');
    }

    return AgencyProjectMapper.toDto(project);
  }

  async update(
    id: string,
    updateAgencyProjectDto: Partial<CreateAgencyProjectDto>,
  ): Promise<AgencyProjectDto> {
    await this.findOne(id); // Vérifie que le projet existe et est actif

    if (updateAgencyProjectDto.title) {
      const existingProjects = await this.agencyProjectRepository.findByTitle(
        updateAgencyProjectDto.title,
      );
      if (existingProjects.some((project) => project._id.toString() !== id)) {
        throw new ConflictException('A project with this title already exists');
      }
    }

    let urlsObject ;
    if (updateAgencyProjectDto.contents && updateAgencyProjectDto.contents.length > 0) {
        urlsObject = await this.handleFiles(updateAgencyProjectDto.contents, updateAgencyProjectDto.title);
        delete updateAgencyProjectDto.contents
    }
   

    const updatedProject = await this.agencyProjectRepository.update(
      id,
      updateAgencyProjectDto,
    );
    return AgencyProjectMapper.toDto(updatedProject);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // Vérifie que le projet existe et est actif
    await this.agencyProjectRepository.remove(id);
  }

  async addImage(id: string, imageUrl: string): Promise<AgencyProjectDto> {
    const project = await this.agencyProjectRepository.addImage(id, imageUrl);
    return AgencyProjectMapper.toDto(project);
  }

  async addThumbnail(
    id: string,
    thumbnailUrl: string,
  ): Promise<AgencyProjectDto> {
    const project = await this.agencyProjectRepository.addThumbnail(
      id,
      thumbnailUrl,
    );
    return AgencyProjectMapper.toDto(project);
  }

  async searchProjects(searchTerm: string): Promise<AgencyProjectDto[]> {
    const projects = await this.agencyProjectRepository.findByTitle(searchTerm);
    return projects.map((project) => AgencyProjectMapper.toDto(project));
  }

  private async handleFiles(contents: string[], title: string) {
    const uploadPromises = contents.map(async (base64Image, ind) => {
      const fileName = `img_${title}_${ind + 1}.png`;
      const compressedFileName = `img_${title}_${ind + 1}_thumbnail.webp`;

      // Get file buffer
      const fileBuffer = await this.minioService.getFileFromBase64(base64Image);

      // Upload original image
      const originalUpload = await this.minioService.upload({
        buffer: fileBuffer,
        size: getFileSize(base64Image.length),
        mimetype: 'image/png',
        fieldname: fileName,
        originalname: fileName,
        encoding: '',
      });

      // Generate and upload thumbnail
      const thumbnailBuffer = await sharp(fileBuffer)
        .resize({
          width: 200,
          height: 200,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: 75 })
        .toBuffer();

      const thumbnailUpload = await this.minioService.upload({
        buffer: thumbnailBuffer,
        size: getFileSize(thumbnailBuffer.length),
        mimetype: 'image/webp',
        fieldname: compressedFileName,
        originalname: compressedFileName,
        encoding: '',
      });

      return [originalUpload, thumbnailUpload];
    });

    // Parallel uploads
    this.logger.log('Uploading files to MinIO...');
    const urlsImages = [];
    const urlsThumbnails = [];
    (await Promise.all(uploadPromises)).forEach((item) => {
      urlsImages.push(item[0]);
      urlsThumbnails.push(item[1]);
    });

    this.logger.log('Links Image : ', urlsImages);
    this.logger.log('Links Thumbnail : ', urlsThumbnails);
    return {
      images: urlsImages,
      thumbnails: urlsThumbnails,
    };
  }
}
