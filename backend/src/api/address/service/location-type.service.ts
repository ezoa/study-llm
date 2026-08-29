import { ConflictException, Injectable, Logger, NotFoundException } from "@nestjs/common";

import { Not, Repository } from 'typeorm';
import { LocationTypeMapper } from "../mapper/location-type.mapper";
import { CreateLocationTypeDto } from "../dto/request/create-location-type.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { LocationTypeDto } from "../dto/response/location-type.dto";
import { LocationTypeEntity } from "../model/location-type.model";

@Injectable()
export class LocationTypeService {
    private readonly logger = new Logger(LocationTypeService.name);

    constructor(
        @InjectRepository(LocationTypeEntity)
        private userRepository : Repository<LocationTypeEntity>,
    ) {}


    async getAll()  : Promise<LocationTypeDto[]>  {
        const results : LocationTypeEntity[] = await this.userRepository.find({ where : { enable : true } });
        return results.map(locationType => LocationTypeMapper.toDto(locationType))
    }



    async getByTitle(title : string) {
        return await this.userRepository.findOne({ where : { title } });
    }

    async getById(id : number) {
        return await this.userRepository.findOne({ where : { id } });
    }


    
    async findOne(id : number) : Promise<LocationTypeDto> {
        const result = await this.userRepository.findOne({ where : { id } });
        return LocationTypeMapper.toDto(result)
    }

    async create(locationTypeDto : CreateLocationTypeDto)  : Promise<LocationTypeDto>  {
        if (await this.getByTitle(locationTypeDto.title)) {
            throw new ConflictException("Cet locationType existe déja !");
        }
        
        let locationTypeToCreate = LocationTypeMapper.toEntity(locationTypeDto)
        const result = await this.userRepository.save(locationTypeToCreate);
        return LocationTypeMapper.toDto(result)
    }



    async update(id : number , locationTypeDto : CreateLocationTypeDto) : Promise<LocationTypeDto>  {
        let foundLocationType = await this.getById(id)
        if (!foundLocationType) {
            throw new NotFoundException("Cet locationType n'existe pas !");
        }

        foundLocationType.title = locationTypeDto.title ?? foundLocationType.title ;
        foundLocationType.code = locationTypeDto.code  ?? foundLocationType.code  ;
        foundLocationType.description = locationTypeDto.description  ?? foundLocationType.description  ;
        
        const result = await this.userRepository.save(foundLocationType);
        return LocationTypeMapper.toDto(result)
    }




    async remove(id : number) {
        let foundLocationType = await this.getById(id)
        if (!foundLocationType) {
            throw new NotFoundException("Ce type n'existe pas !");
        }

        foundLocationType.enable = false
        await this.userRepository.save(foundLocationType);
    }
}