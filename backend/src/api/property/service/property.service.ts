import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { Types } from 'mongoose';
import { PropertyDto } from '../dto/response/property.dto';
import { PropertyMapper } from '../mapper/property.mapper';
import { PropertyRepository } from '../repository/property.repository';
import { MinioClientService } from 'src/common/storage/minio/minio.service';
import { CreatePropertyDto } from '../dto/request/create-property.dto';
import { PropertyTypeService } from './property-type.service';
import { Pager, PaginatedQuery } from 'src/common/objects/pager';
import { PropertySearchObject } from '../object/filters.object';
import * as sharp from 'sharp';
import { ZoneService } from 'src/api/zone/zone.service';
import { AgentService } from 'src/api/agent/service/agent.service';
import { AgencyService } from 'src/api/agent/service/agency.service';
import { PropertyAmnetyService } from './property-amnety.service';

@Injectable()
export class PropertyService {
  private readonly logger = new Logger(PropertyService.name);

  constructor(
    private readonly proprieteRepository: PropertyRepository,
    private readonly proprieteTypeService: PropertyTypeService,
    private readonly propertyAmnetyService: PropertyAmnetyService,
    private readonly agentService: AgentService,
    private readonly agencyService: AgencyService,
    private readonly zoneService: ZoneService,
    @Inject(MinioClientService)
    private minioService: MinioClientService,
  ) {}

  async create(
    user: any,
    createPropertyDto: CreatePropertyDto,
  ): Promise<PropertyDto> {
    this.logger.log(
      ` *** Property Creation Process started with data ; ${JSON.stringify(createPropertyDto)} *** `,
    );

    // Validation du nom unique
    const { nom, contents } = createPropertyDto;
    if (await this.proprieteRepository.findByNom(nom)) {
      throw new ConflictException('Veuillez changer le nom de votre propriété');
    }

    // Validation du type de propriété
    const propertyType = await this.proprieteTypeService.findOne(
      createPropertyDto.typePropriete,
    );

    let comodites = []
    if (createPropertyDto.commodites && createPropertyDto.commodites.length > 0) {
      const commoditesTmp = await this.propertyAmnetyService.findByList(createPropertyDto.commodites);
      comodites = commoditesTmp.map(x => x.id)
    }
    // Validation du zone
    const zone = await this.zoneService.getDetail(
      createPropertyDto.localisation.placeId,
    );
    if (!zone) {
      throw new BadRequestException('Zone invalide');
    }

    // Validation du agent
    let agentId = null;
    if (createPropertyDto.agent) {
      const agent = await this.agentService.findOne(createPropertyDto.agent);
      if (!agent) {
        throw new BadRequestException('Agent invalide');
      }
      agentId = agent.id;
    }

    // Validation de l'agence
    let agencyId = null;
    if (createPropertyDto.agency) {
      const agency = await this.agencyService.findOne(createPropertyDto.agency);
      if (!agency) {
        throw new BadRequestException('Agence invalide');
      }
      agencyId = agency.id;
    }

    // Traitement des images si présentes
    let urlsObject = { photos: [], thumbnails: [] };
    if (contents && contents.length > 0) {
      this.logger.log(
        `Processing ${contents.length} images for property: ${nom}`,
      );
      urlsObject = await this.handleFiles(contents, nom);
    }

    const propertyToCreate: any = {
      ...createPropertyDto,
      typePropriete: propertyType.id,
      localisation: zone,
      comodites,
      agent: agentId ?? null,
      agency: agencyId ?? null,
      photos: urlsObject.photos,
      thumbnails: urlsObject.thumbnails,
      enable: true,
    };

    // Supprimer le champ contents du DTO car il ne doit pas être sauvé en DB
    delete propertyToCreate.contents;

    const newProperty = await this.proprieteRepository.create(propertyToCreate);
    return PropertyMapper.toDto(newProperty);
  }

  async findAll(
    user: any,
    filters: PropertySearchObject,
  ): Promise<Pager<PropertyDto>> {
    this.logger.log(
      ` *** Property Search Process started with filters ; ${JSON.stringify(filters)} *** `,
    );

    const query: any = {
      page: filters.page,
      limit: filters.limit,
      enable: true,
    };

    // Filtres de prix
    if (filters.prixMin) query.price = { $gte: filters.prixMin };
    if (filters.prixMax)
      query.price = { ...query.price, $lte: filters.prixMax };

    // Filtres de surface
    if (filters.surfaceMin)
      query.surfaceHabitable = { $gte: filters.surfaceMin };
    if (filters.surfaceMax)
      query.surfaceHabitable = {
        ...query.surfaceHabitable,
        $lte: filters.surfaceMax,
      };

    // Filtres de chambres et salles de bain
    if (filters.bedroom) query.nombreChambres = { $gte: filters.bedroom };
    if (filters.bath) query.nombreSallesBain = { $gte: filters.bath };

    // Filtres de type
    if (filters.type) query.typePropriete = new Types.ObjectId(filters.type);

    // Tri par défaut
    const sort = { createdAt: -1 };

    const [count, data] = await Promise.all([
      this.proprieteRepository.count(query),
      this.proprieteRepository.findAll(query, sort),
    ]);
    const properties = data.map((item) => PropertyMapper.toDto(item));

    const pager: Pager<PropertyDto> = {
      data: properties,
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(count / filters.limit),
    };

    return pager;
  }

  async findOne(user: any, id: string): Promise<PropertyDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const property = await this.proprieteRepository.findOne(id);
    if (!property || !property.enable) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    // Incrémenter les vues
    await this.incrementVues(id);

    return PropertyMapper.toDto(property);
  }

  async update(
    id: string,
    updatePropertyDto: CreatePropertyDto,
  ): Promise<PropertyDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const existingProperty = await this.proprieteRepository.findOne(id);
    if (!existingProperty) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    // Validation du nom unique si modifié
    if (
      updatePropertyDto.nom &&
      updatePropertyDto.nom !== existingProperty.nom
    ) {
      const propertyWithSameName = await this.proprieteRepository.findByNom(
        updatePropertyDto.nom,
      );
      if (propertyWithSameName) {
        throw new ConflictException('Une propriété avec ce nom existe déjà');
      }
    }

    // Validation du type si modifié
    if (updatePropertyDto.typePropriete) {
      await this.proprieteTypeService.findOne(updatePropertyDto.typePropriete);
    }

    // Traitement des nouvelles images si présentes
    const { contents } = updatePropertyDto;
    let updateData = { ...updatePropertyDto };

    if (contents && contents.length > 0) {
      this.logger.log(
        `Processing ${contents.length} new images for property update: ${id}`,
      );
      const urlsObject = await this.handleFiles(
        contents,
        updatePropertyDto.nom || existingProperty.nom,
      );

      // Ajouter les nouvelles images aux existantes (ou les remplacer selon la logique métier)
      updateData.photos = [
        ...(existingProperty.photos || []),
        ...urlsObject.photos,
      ];
      updateData.thumbnails = [
        ...(existingProperty.thumbnails || []),
        ...urlsObject.thumbnails,
      ];
    }

    // Supprimer le champ contents du DTO car il ne doit pas être sauvé en DB
    delete updateData.contents;

    const updatedProperty = await this.proprieteRepository.update(
      id,
      updateData,
    );
    return PropertyMapper.toDto(updatedProperty);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const property = await this.proprieteRepository.findOne(id);
    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    await this.proprieteRepository.remove(id);
  }

  async findByAgent(
    agentId: string,
    pageElement: PaginatedQuery,
  ): Promise<{ properties?: PropertyDto[]; pager?: Pager<PropertyDto> }> {
    if (!Types.ObjectId.isValid(agentId)) {
      throw new BadRequestException('Invalid agent ID format');
    }
    if (pageElement && pageElement.pagination) {
      const sort = { createdAt: -1 };
      const query: any = {
        agent: agentId,
        page: pageElement.page,
        limit: pageElement.limit,
        enable: true,
      };
      const [count, data] = await Promise.all([
        this.proprieteRepository.count(query),
        this.proprieteRepository.findAll(query, sort),
      ]);
      const properties = data.map((item) => PropertyMapper.toDto(item));

      const pager: Pager<PropertyDto> = {
        data: properties,
        page: pageElement.page,
        limit: pageElement.limit,
        totalPages: Math.ceil(count / pageElement.limit),
      };

      return { pager };
    } else {
      const properties = (
        await this.proprieteRepository.findByAgent(agentId)
      ).map((property) => PropertyMapper.toDto(property));
      return { properties };
    }
  }

  async findByAgency(agencyId: string, pageElement: PaginatedQuery,): Promise<{ properties?: PropertyDto[]; pager?: Pager<PropertyDto> }> {
    if (!Types.ObjectId.isValid(agencyId)) {
      throw new BadRequestException('Invalid agency ID format');
    }


    if (pageElement && pageElement.pagination) {
      const sort = { createdAt: -1 };
      const query: any = {
        agencyId: agencyId,
        page: pageElement.page,
        limit: pageElement.limit,
        enable: true,
      };
      const [count, data] = await Promise.all([
        this.proprieteRepository.count(query),
        this.proprieteRepository.findAll(query, sort),
      ]);
      const properties = data.map((item) => PropertyMapper.toDto(item));

      const pager: Pager<PropertyDto> = {
        data: properties,
        page: pageElement.page,
        limit: pageElement.limit,
        totalPages: Math.ceil(count / pageElement.limit),
      };

      return { pager };
    } else {
      const properties = (
        await this.proprieteRepository.findByAgency(agencyId)
      ).map((property) => PropertyMapper.toDto(property));
      return { properties };
    }
  }

  async findByType(typeId: string): Promise<PropertyDto[]> {
    if (!Types.ObjectId.isValid(typeId)) {
      throw new BadRequestException('Invalid type ID format');
    }

    const properties = await this.proprieteRepository.findByType(typeId);
    return properties.map((property) => PropertyMapper.toDto(property));
  }

  private async incrementVues(propertyId: string) {
    this.logger.log(` increment counter vues for property : ${propertyId} `);

    const property = await this.proprieteRepository.findOne(propertyId);
    if (property) {
      property.nombreVues = (property.nombreVues ?? 0) + 1;
      await this.proprieteRepository.updateEntity(propertyId, property);
      this.logger.log(
        ` Operation Finished , new counter of ${propertyId} is ${property.nombreVues} `,
      );
    }
  }

  // Méthodes pour les statistiques
  async getStats(): Promise<any> {
    const total = await this.proprieteRepository.count({ enable: true });
    return {
      total,
      // Ajouter d'autres statistiques si nécessaire
    };
  }

  /**
   * Traite les images en base64 et les upload vers MinIO
   * @param contents Array d'images en base64
   * @param nom Nom de la propriété pour nommer les fichiers
   * @returns Objet contenant les URLs des images et thumbnails
   */
  private async handleFiles(
    contents: string[],
    nom: string,
  ): Promise<{ photos: string[]; thumbnails: string[] }> {
    if (!contents || contents.length === 0) {
      return { photos: [], thumbnails: [] };
    }

    this.logger.log(
      `Starting file upload process for ${contents.length} images`,
    );

    const uploadPromises = contents.map(async (base64Image, ind) => {
      const fileName = `img_${nom}_${ind + 1}.png`;
      const compressedFileName = `img_${nom}_${ind + 1}_thumbnail.webp`;

      try {
        // Get file buffer from base64
        const fileBuffer =
          await this.minioService.getFileFromBase64(base64Image);

        // Upload original image
        const originalFile = {
          fieldname: 'file',
          buffer: fileBuffer,
          originalname: fileName,
          encoding: '7bit',
          mimetype: 'image/png' as const,
          size: fileBuffer.length,
        };
        const originalUrl = await this.minioService.upload(originalFile);
        this.logger.log(`Original image uploaded: ${originalUrl}`);

        // Create and upload thumbnail
        const compressedBuffer = await sharp(fileBuffer)
          .resize(300, 200, { fit: 'cover' })
          .webp({ quality: 80 })
          .toBuffer();

        const thumbnailFile = {
          fieldname: 'file',
          buffer: compressedBuffer,
          originalname: compressedFileName,
          encoding: '7bit',
          mimetype: 'image/webp' as const,
          size: compressedBuffer.length,
        };
        const thumbnailUrl = await this.minioService.upload(thumbnailFile);
        this.logger.log(`Thumbnail uploaded: ${thumbnailUrl}`);

        return {
          original: originalUrl,
          thumbnail: thumbnailUrl,
        };
      } catch (error) {
        this.logger.error(`Error processing image ${ind + 1}:`, error);
        throw new BadRequestException(
          `Erreur lors du traitement de l'image ${ind + 1}`,
        );
      }
    });

    const uploadResults = await Promise.all(uploadPromises);

    const photos = uploadResults.map((result) => result.original);
    const thumbnails = uploadResults.map((result) => result.thumbnail);

    this.logger.log(
      `File upload completed. ${photos.length} photos and ${thumbnails.length} thumbnails created`,
    );

    return { photos, thumbnails };
  }
}
