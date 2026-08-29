import { BadRequestException, ConflictException, Inject, Injectable, Logger, NotFoundException } from "@nestjs/common";

import { Types } from "mongoose";
import { PropertyDto } from "../dto/response/property.dto";
import { PropertyMapper } from "../mapper/property.mapper";
import { PropertyRepository } from "../repository/property.repository";
import { MinioClientService } from "src/common/storage/minio/minio.service";
import { CreatePropertyDto } from "../dto/request/create-property.dto";
import { getFileSize } from "src/common/helper/functions.helper";
import * as sharp from 'sharp';
import { ReservationRepository } from "../repository/reservation.repository";
import { ReservationMapper } from "../mapper/reservation.mapper";
import { PropertyFavoriteRepository } from "../repository/property-favorite.repository";
import { VisiteRepository } from "../repository/visite.repository";
import { VisiteMapper } from "../mapper/visite.mapper";
import { UserType } from "src/api/user/object/user-type.enum";
import { PropertySearchObject } from "../object/filters.object";
import { UserService } from "src/api/user/service/user.service";



@Injectable()
export class PropertyService {

  private readonly logger = new Logger(PropertyService.name);
  constructor(
    private readonly proprieteRepository: PropertyRepository,
    private readonly reservationRepository: ReservationRepository,
    private readonly visiteRepository: VisiteRepository,
    
    private readonly userService: UserService,
    private readonly favoriteRepository: PropertyFavoriteRepository,
    @Inject(MinioClientService)
    private minioService: MinioClientService
  ) {}

  async create(user : any, createPropertyDto: CreatePropertyDto): Promise<PropertyDto> {
    this.logger.log(` *** Property Creation Process started with data ; ${JSON.stringify(createPropertyDto)} *** `)


    let owner = createPropertyDto.ownerId;
    if (user.type === UserType.USER.toLowerCase()
      || user.type === UserType.AGENT.toLowerCase() ) {
      owner = user.id;
    } else if (!owner) {
      throw new BadRequestException('Veuilez preciser le propriétaire de cette proprieté');
    }

    this.logger.debug(` Property Owner id : ${owner} and Type : ${user.type}`);

    const {title , contents} = createPropertyDto;
    
    if (await this.proprieteRepository.findByTitle(title)) {
      throw new ConflictException('Veuillez changer le titre de votre publication');
    }

    let urlsObject = await this.handleFiles(contents, title);

    let agencyCode = null;

    if (user.agency) {
      agencyCode = user.agency
    }

    const propertyToCreate = {
      ...createPropertyDto,
      ...urlsObject,
      ownerId : owner,
      agencyCode : agencyCode
    };
    
    return PropertyMapper.toDto(
      await this.proprieteRepository.create(propertyToCreate)
    );
  }

  async findAll(user : any, filters: PropertySearchObject): Promise<PropertyDto[]> {
    this.logger.log(` ** Searching for all Properties ** `)

    const query: any = {
      page: filters.page,
      limit: filters.limit,
      enable: true
    };

    if (filters.prixMin) query.price = { $gte: filters.prixMin };
    if (filters.prixMax) query.price = { ...query.price, $lte: filters.prixMax };
    if (filters.surfaceMin) query.squareFootage = { $gte: filters.surfaceMin };
    if (filters.surfaceMax) query.squareFootage = { ...query.squareFootage, $lte: filters.surfaceMax };
    if (filters.bedroom) query.bedrooms = { $gte: filters.bedroom };
    if (filters.bath) query.bathrooms = { $gte: filters.bath };
    if (filters.type) query["propertyType.id"] = filters.type;
    if (filters.status) query.status = filters.status;
    if (filters.listingType) query.listingType = filters.listingType;
    if (filters.city) query["address.display_name"] = new RegExp(filters.city, 'i');
    if (filters.furnished !== undefined) query.furnished = filters.furnished;

    const sort: any = {};
    if (filters.sortBy) {
        sort[filters.sortBy] = filters.sortOrder === 'desc' ? -1 : 1;
    }

    this.logger.log(` ** Filters are : ${JSON.stringify(query)} and sort is : ${JSON.stringify(sort)} ** `)


    let properties = (await this.proprieteRepository.findAll(query, sort))
    .map(item => PropertyMapper.toDto(item));

    this.logger.log(` Found ${properties.length} Properties `)

    if (user && user.type === UserType.USER.toLowerCase()) {
      this.logger.log(` Current User connected is ${user.id}, search for user favorite properties`)
      const userFavorite = await this.favoriteRepository.findByUserId(user.id)
      if (userFavorite && userFavorite.properties.length > 0) {
        return properties.map(item => {
          return {
            ...item, isFavorite : userFavorite.properties.includes(item.id) 
          }
        }) 
      }
      
    }

    return properties;
  }


  async findUserProperties(user : any): Promise<PropertyDto[]> {
    this.logger.log(` ** Searching for all Properties for user : ${JSON.stringify(user)} ** `)

    let properties = (await this.proprieteRepository.findByOwner(user.id))
    .map(item => PropertyMapper.toDto(item));

    this.logger.log(` Found ${properties.length} Properties `)

    return properties;
  }


  

  async findUserFavoritesProperties(user : any): Promise<PropertyDto[]> {
    this.logger.log(` ** Searching for all favorite Properties for user : ${JSON.stringify(user)} ** `)

    const favorite = await this.favoriteRepository.findByUserId(user.id);

    let properties = (await this.proprieteRepository.findByIdList(favorite.properties))
    .map(item => PropertyMapper.toDto(item));

    this.logger.log(` Found ${properties.length} Properties `)

    return properties;
  }



  

  async findOne(id: string): Promise<PropertyDto> {
    this.logger.log(` *** Searching for Property with id ${id} *** `) ;
  
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const property = await this.proprieteRepository.findOne(id);
    if (!property || !property.enable) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    let foundOwner = null
    if (property && property.ownerId) {
      this.logger.log(` Getting Owner Informations  id ${property.ownerId} *** `) ;
      foundOwner = await this.userService.findOne(property.ownerId);
    }

    this.logger.log(` *** Searching for Property reservations *** `) ;
   
    const reservations = (await  this.reservationRepository.findByProperty(id))
      .map(reservation => ReservationMapper.toDto(reservation)) 


    const visites = (await  this.visiteRepository.findByProperty(id))
      .map(visits => VisiteMapper.toDto(visits)) 
    
    this.logger.log(` Found ${reservations.length} reservations for Property `);
    this.logger.log(` Found ${visites.length} visites for Property `);

    let propertyDto = PropertyMapper.toDto(property);
    propertyDto.reservations = reservations;
    propertyDto.visites = visites;
    propertyDto.owner = foundOwner;
    
    return propertyDto;
  }

  

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    
    await this.findOne(id);
    await this.proprieteRepository.remove(id);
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
        mimetype: "image/png",
        fieldname: fileName,
        originalname: fileName,
        encoding: ''
      });
      
      // Generate and upload thumbnail
      const thumbnailBuffer = await sharp(fileBuffer)
        .resize({
          width: 200, 
          height: 200, 
          fit: 'inside', 
          withoutEnlargement: true 
        })
        .webp({ quality: 75 })
        .toBuffer();
      
      const thumbnailUpload = await this.minioService.upload({
        buffer: thumbnailBuffer,
        size: getFileSize(thumbnailBuffer.length),
        mimetype: "image/webp",
        fieldname: compressedFileName,
        originalname: compressedFileName,
        encoding: ''
      });
      
      return [originalUpload, thumbnailUpload];
    });
    
    // Parallel uploads
    this.logger.log("Uploading files to MinIO...");
    const urlsImages = [];
    const urlsThumbnails = [];
    (await Promise.all(uploadPromises)).forEach(item => {
      urlsImages.push(item[0]);
      urlsThumbnails.push(item[1]);
    });
    
    this.logger.log("Links Image : ", urlsImages);
    this.logger.log("Links Thumbnail : ", urlsThumbnails);
    return {
      images : urlsImages,
      thumbnails : urlsThumbnails
    };
  
  }
}
