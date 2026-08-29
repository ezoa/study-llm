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
import { getFileSize } from 'src/common/helper/functions.helper';
import * as sharp from 'sharp';
import { ReservationRepository } from '../repository/reservation.repository';
import { ReservationMapper } from '../mapper/reservation.mapper';
import { PropertyFavoriteRepository } from '../repository/property-favorite.repository';
import { VisiteRepository } from '../repository/visite.repository';
import { VisiteMapper } from '../mapper/visite.mapper';
import { UserType } from 'src/api/user/object/user-type.enum';
import { PropertySearchObject } from '../object/filters.object';
import { UserService } from 'src/api/user/service/user.service';
import { PropertyTypeService } from './property-type.service';
import { Pager } from 'src/common/objects/pager';
import { PropertyResumeListDto } from '../dto/response/property-resume-list.dto';
import { SubscriptionService } from 'src/api/subscription/service/subscription.service';
import { ProducerService } from 'src/common/cache/services/producer.service';
import { EventType } from 'src/common/cache/constants/event-type.constant';
import { ViewCounterData } from 'src/shared/objects/view-data.object';

@Injectable()
export class PropertyService {
  private readonly logger = new Logger(PropertyService.name);
  constructor(
    private readonly proprieteRepository: PropertyRepository,
    private readonly proprieteTypeService: PropertyTypeService,
    private readonly reservationRepository: ReservationRepository,
    private readonly visiteRepository: VisiteRepository,

    private readonly userService: UserService,
    private readonly subscriptionService: SubscriptionService,
    private readonly favoriteRepository: PropertyFavoriteRepository,
    @Inject(MinioClientService)
    private minioService: MinioClientService,

    private readonly producerService: ProducerService,
  ) {}

  async getDisplayState(userId, existingPropertieNumber: number) {
    const activeSubscription =
      await this.subscriptionService.getUserActive(userId);
    if (activeSubscription && activeSubscription.enable) {
      return true;
    } else {
      if (existingPropertieNumber == 0) {
        await this.subscriptionService.subscribeToSystemOffer(userId);
        return true;
      }
      return false;
    }
  }

  async incrementVues(propertyId: string) {
    this.logger.log(` increment counter vues for property : ${propertyId} `);

    const property =  await this.proprieteRepository.findOne(propertyId)
    if (property) {
      this.logger.log(` property found , start update of counter : ${propertyId} `);
      property.vues = (property.vues ?? 0) + 1;
      await this.proprieteRepository.updateEntity(propertyId, property)
      this.logger.log(` Operation Finished , new counter of ${propertyId} is ${property.vues} `);
    }
  }

  async create(
    user: any,
    createPropertyDto: CreatePropertyDto,
  ): Promise<PropertyDto> {
    this.logger.log(
      ` *** Property Creation Process started with data ; ${JSON.stringify(createPropertyDto)} *** `,
    );

    let owner = createPropertyDto.ownerId;
    if (
      user.type === UserType.USER.toLowerCase() ||
      user.type === UserType.AGENT.toLowerCase()
    ) {
      owner = user.id;
    } else if (!owner) {
      throw new BadRequestException(
        'Veuilez preciser le propriétaire de cette proprieté',
      );
    }
    this.logger.debug(` Property Owner id : ${owner} and Type : ${user.type}`);

    // get Number of user properties
    const userNbOfProperties = await this.proprieteRepository.count({
      ownerId: owner,
      enable: true,
    });
    this.logger.debug(` User has ${userNbOfProperties} Properties`);

    const propertyDisplayState = await this.getDisplayState(
      owner,
      userNbOfProperties,
    );
    // fetch type property
    const propertyType = await this.proprieteTypeService.findOne(
      createPropertyDto.propertyType.id,
    );
    if (
      (createPropertyDto.forrent == undefined ||
        createPropertyDto.forrent == null) &&
      (propertyType.forrent == null || propertyType.forrent == undefined)
    ) {
      throw new BadRequestException(
        'Veuilez preciser si ce bien est la vente ou la location ',
      );
    }

    const { title, contents } = createPropertyDto;

    if (await this.proprieteRepository.findByTitle(title)) {
      throw new ConflictException(
        'Veuillez changer le titre de votre publication',
      );
    }

    let urlsObject = await this.handleFiles(contents, title);

    let agencyCode = null;

    if (user.agency) {
      agencyCode = user.agency;
    }

    const propertyToCreate = {
      ...createPropertyDto,
      ...urlsObject,
      propertyType: propertyType,
      ownerId: owner,
      isDisplayed: propertyDisplayState,
      forrent: propertyType.forrent ?? createPropertyDto.forrent,
      residency: propertyType.isresidence,
      agencyCode: agencyCode,
    };

    const newProperty = await this.proprieteRepository.create(propertyToCreate);

    if (user.type === UserType.USER.toLowerCase()) {
      await this.userService.upgradeToAgent(user.id);
    }
    this.producerService.pushSubscriptionEvent(EventType.NEW_PROPERTY, owner);
    return PropertyMapper.toDto(newProperty);
  }

  async findAll(
    user: any,
    filters: PropertySearchObject,
  ): Promise<Pager<PropertyDto>> {
    this.logger.log(` ** Searching for all Properties ** `);

    const query: any = {
      page: filters.page,
      limit: filters.limit,
      enable: true,
      isDisplayed: true,
    };

    if (filters.prixMin) query.price = { $gte: filters.prixMin };
    if (filters.prixMax)
      query.price = { ...query.price, $lte: filters.prixMax };
    if (filters.surfaceMin) query.squareFootage = { $gte: filters.surfaceMin };
    if (filters.surfaceMax)
      query.squareFootage = {
        ...query.squareFootage,
        $lte: filters.surfaceMax,
      };
    if (filters.bedroom) query.bedrooms = { $gte: filters.bedroom };
    if (filters.bath) query.bathrooms = { $gte: filters.bath };
    if (filters.type) query['propertyType.id'] = filters.type;
    if (filters.status) query.status = filters.status;
    if (filters.city)
      query['address.display_name'] = new RegExp(filters.city, 'i');

    const sort: any = {};
    if (filters.sortBy) {
      sort[filters.sortBy] = filters.sortOrder === 'desc' ? -1 : 1;
    } else {
      sort['updatedAt'] = -1;
    }

    this.logger.log(
      ` ** Filters are : ${JSON.stringify(query)} and sort is : ${JSON.stringify(sort)} ** `,
    );

    const [data, total] = await Promise.all([
      this.proprieteRepository.findAll(query, sort),
      this.proprieteRepository.count(query),
    ]);

    let properties = data.map((item) => PropertyMapper.toDto(item));

    this.logger.log(` Found ${properties.length} Properties `);

    if (user && user.type === UserType.USER.toLowerCase()) {
      this.logger.log(
        ` Current User connected is ${user.id}, search for user favorite properties`,
      );
      const userFavorite = await this.favoriteRepository.findByUserId(user.id);

      if (userFavorite && userFavorite.properties.length > 0) {
        const propertiesWithFavoriotes = properties.map((item) => {
          return {
            ...item,
            isFavorite: userFavorite.properties.includes(item.id),
          };
        });
        return {
          page: filters.page,
          limit: filters.limit,
          totalPages: Math.ceil(total / filters.limit),
          data: propertiesWithFavoriotes,
        };
      }
    }

    return {
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(total / filters.limit),
      data: properties,
    };
  }

  async getAllUserProperties(ownerId: any): Promise<PropertyDto[]> {
    this.logger.log(`  Listing all Properties for user : ${ownerId} ** `);

    const data = await this.proprieteRepository.findByOwner(ownerId);

    let properties = data.map((item) => PropertyMapper.toDto(item));
    this.logger.log(` Found ${properties.length} Properties `);
    return properties;
  }

  async findUserProperties(
    user: any,
    filters: PropertySearchObject,
  ): Promise<Pager<PropertyDto>> {
    this.logger.log(
      ` ** Searching for all Properties for user : ${JSON.stringify(user)} ** `,
    );

    const ownerId = user.id;
    const query: any = {
      page: filters.page,
      limit: filters.limit,
      enable: true,
      ownerId,
    };

    const sort: any = {};
    if (filters.sortBy) {
      sort[filters.sortBy] = filters.sortOrder === 'desc' ? -1 : 1;
    } else {
      sort['updatedAt'] = -1;
    }

    const [data, total] = await Promise.all([
      this.proprieteRepository.findAll(query, sort),
      this.proprieteRepository.count(query),
    ]);

    let properties = data.map((item) => PropertyMapper.toDto(item));

    this.logger.log(` Found ${properties.length} Properties `);

    return {
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(total / filters.limit),
      data: properties,
    };
  }

  async resumeByType(user: any): Promise<PropertyResumeListDto[]> {
    this.logger.log(
      ` ** listing last added properties of each type for user : ${JSON.stringify(user)} ** `,
    );

    // list les types de propiete

    const listType = await this.proprieteTypeService.findAll();

    this.logger.log(` Found ${listType.length} Properties types `);

    let result: PropertyResumeListDto[] = [];

    for (let index = 0; index < listType.length; index++) {
      const element = listType[index];
      const propertiesFound = await this.proprieteRepository.findByType(
        element.id,
      );
      this.logger.log(` Found ${propertiesFound.length} Properties `);

      result.push({
        data: propertiesFound.map((item) => PropertyMapper.toDto(item)),
        type: element.title,
        id: element.id,
      });
    }

    return result;
  }

  async checkUserRights(user: any): Promise<any> {
    this.logger.log(
      ` ** looking for user authorization de create a property: ${JSON.stringify(user)} ** `,
    );

    const owner = await this.userService.findOne(user.id);

    if (owner.userType == UserType.AGENT) {
      const activeSubscription = await this.subscriptionService.getUserActive(
        user.id,
      );
      if (!activeSubscription) {
        throw new BadRequestException('Vous n,avez pas de souscription active');
      }
    }
    return 'ok';
  }

  async findUserFavoritesProperties(user: any): Promise<PropertyDto[]> {
    this.logger.log(
      ` ** Searching for all favorite Properties for user : ${JSON.stringify(user)} ** `,
    );

    const favorite = await this.favoriteRepository.findByUserId(user.id);

    let properties = (
      await this.proprieteRepository.findByIdList(favorite.properties)
    ).map((item) => PropertyMapper.toDto(item));

    this.logger.log(` Found ${properties.length} Properties `);

    return properties;
  }

  async findOne(
    user: any,
    id: string,
    ip: string,
    fingerprint: string,
  ): Promise<PropertyDto> {
    this.logger.log(` *** Searching for Property with id ${id} *** `);

    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const property = await this.proprieteRepository.findOne(id);
    if (!property || !property.enable) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    let foundOwner = null;
    if (property && property.ownerId) {
      this.logger.log(
        ` Getting Owner Informations  id ${property.ownerId} *** `,
      );
      foundOwner = await this.userService.findOne(property.ownerId);
    }

    this.logger.log(` *** Searching for Property reservations *** `);

    const reservations = (
      await this.reservationRepository.findByProperty(id)
    ).map((reservation) => ReservationMapper.toDto(reservation));

    const visites = (await this.visiteRepository.findByProperty(id)).map(
      (visits) => VisiteMapper.toDto(visits),
    );

    this.logger.log(` Found ${reservations.length} reservations for Property `);
    this.logger.log(` Found ${visites.length} visites for Property `);

    this.logger.log(
      ` Current User connected is ${user.id}, search for user favorite properties`,
    );
    const userFavorite = await this.favoriteRepository.findByUserId(user.id);

    let propertyDto = PropertyMapper.toDto(property);
    propertyDto.reservations = reservations;
    propertyDto.visites = visites;
    propertyDto.owner = foundOwner;
    if (userFavorite && userFavorite.properties.length > 0) {
      propertyDto.isFavorite = userFavorite.properties.includes(id);
    }

    this.producerService.pushStatsEvent(EventType.VIEW_PROPERTY, {
      propertyId: id,
      userId: user.id,
      fingerprint,
      ip,
    } as ViewCounterData);
    return propertyDto;
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    const property = await this.proprieteRepository.findOne(id);
    if (!property || !property.enable) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }
    await this.proprieteRepository.remove(id);
  }

  async disablePropertiesOfUser(userId: string): Promise<void> {
    this.logger.log(` Disable user properties start , User id : ${userId} `);
    const properties = await this.proprieteRepository.findByOwner(userId);
    this.logger.log(
      ` USERID : ${userId} | Found ${properties.length} properties `,
    );

    if (properties && properties.length > 0) {
      const updatedProperties = properties.map((property) => {
        property.isDisplayed = false;
        return property;
      });
      this.logger.log(` Ready to save entities.... `);
      const result =
        await this.proprieteRepository.saveEntities(updatedProperties);
      this.logger.log(
        ` USERID : ${userId} | Updated ${result.length} properties `,
      );
      if (result && result.length > 0) {
        this.logger.log(
          ` USERID : ${userId} |  properties[0] = ${JSON.stringify(result[0])}`,
        );
      }
      this.logger.log(` Operation finished... `);
    }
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
