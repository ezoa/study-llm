import { ConflictException, Injectable, Logger, NotFoundException } from "@nestjs/common";

import { ILike, Like, Not, Repository } from 'typeorm';
import { LocationMapper } from "../mapper/location.mapper";
import { CreateLocationDto } from "../dto/request/create-location.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { LocationDto } from "../dto/response/location.dto";
import { LocationEntity } from "../model/location.model";
import { LocationTypeService } from "./location-type.service";

@Injectable()
export class LocationService {
    private readonly logger = new Logger(LocationService.name);

    constructor(
        @InjectRepository(LocationEntity)
        private userRepository : Repository<LocationEntity>,
        private locationTypeService : LocationTypeService
    ) {}


    async getAll()  : Promise<LocationDto[]>  {
        this.logger.log("start getAll")
        const relations = ["type", "parent", "parent.type"];
        const results : LocationEntity[] = await this.userRepository.find({ where : { enable : true }, relations });
        return results.map(locationType => LocationMapper.toDto(locationType))
    }



    async find(word:string)  : Promise<LocationDto[]>  {
        this.logger.log("find"+ word)
        const relations = ["type", "parent", "parent.type"];
        const whereClause =  { title : ILike(`%${word}%`) , enable : true }
        const results : LocationEntity[] = await this.userRepository.find({ where : whereClause, relations });
        return results.map(locationType => LocationMapper.toDto(locationType))
    }



    async getByTitle(title : string) {
        return await this.userRepository.findOne({ where : { title } });
    }

    async getById(id : number) {
        return await this.userRepository.findOne({ where : { id } });
    }


    
    async findOne(id : number) : Promise<LocationDto> {
        const result = await this.userRepository.findOne({ where : { id } });
        return LocationMapper.toDto(result)
    }

    async create(locationTypeDto : CreateLocationDto)  : Promise<LocationDto>  {
        if (await this.getByTitle(locationTypeDto.title)) {
            throw new ConflictException("Cet endroit existe déja !");
        }
        
        let locationTypeToCreate = LocationMapper.toEntity(locationTypeDto)
        if (locationTypeDto.type && locationTypeDto.type.id) {
            const type = await this.locationTypeService.getById(locationTypeDto.type.id)
            locationTypeToCreate.type = type
        }
        
        const result = await this.userRepository.save(locationTypeToCreate);
        return LocationMapper.toDto(result)
    }



    async update(id : number , locationTypeDto : CreateLocationDto) : Promise<LocationDto>  {
        let foundLocation = await this.getById(id)
        if (!foundLocation) {
            throw new NotFoundException("Cet endroit n'existe pas !");
        }

        foundLocation.title = locationTypeDto.title ?? foundLocation.title ;
        foundLocation.description = locationTypeDto.description  ?? foundLocation.description  ;
        
        const result = await this.userRepository.save(foundLocation);
        return LocationMapper.toDto(result)
    }




    async remove(id : number) {
        let foundLocation = await this.getById(id)
        if (!foundLocation) {
            throw new NotFoundException("Ce endroit n'existe pas !");
        }

        foundLocation.enable = false
        await this.userRepository.save(foundLocation);
    }
}