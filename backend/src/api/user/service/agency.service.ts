import { ConflictException, Injectable, Logger, NotFoundException } from "@nestjs/common";

import { Not, Repository } from 'typeorm';
import { InjectRepository } from "@nestjs/typeorm";
import { AgencyEntity } from "../model/agency.model";
import { AgencyDto } from "../dto/response/agency.dto";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";
import { AgencyMapper } from "../mapper/agency.mapper";

@Injectable()
export class AgencyService {
    private readonly logger = new Logger(AgencyService.name);

    constructor(
        @InjectRepository(AgencyEntity)
        private userRepository : Repository<AgencyEntity>,
    ) {}


    async getAll(isActive?: boolean)  : Promise<AgencyDto[]>  {
        this.logger.log(`-- Start Agency fetching process`)
        const whereClause =  { enable : true , isActive : isActive != null ? isActive : Not(false) }
        
        const results : AgencyEntity[] = await this.userRepository.find({ where : whereClause});
        return results.map(agency => AgencyMapper.toDto(agency))
    }



    async getByTitle(title : string) {
        return await this.userRepository.findOne({ where : { title } });
    }

    async getById(id : number) {
        return await this.userRepository.findOne({ where : { id } });
    }


    
    async findOne(id : number) : Promise<AgencyDto> {
        const result = await this.userRepository.findOne({ where : { id } });
        return AgencyMapper.toDto(result)
    }

    async create(agencyDto : CreateAgencyDto)  : Promise<AgencyDto>  {
        this.logger.log(`-- Start Agency creation process for Agency : ${JSON.stringify(agencyDto)}`)
        if (await this.getByTitle(agencyDto.title)) {
            throw new ConflictException("Cette agence existe déja !");
        }
        
        let agencyToCreate = AgencyMapper.toEntity(agencyDto)

        const result = await this.userRepository.save(agencyToCreate);
        return AgencyMapper.toDto(result)
    }


    async inProcessCreation(agencyDto : CreateAgencyDto)  : Promise<AgencyEntity>  {
        this.logger.log(`-- Start Agency background creation for Agency : ${JSON.stringify(agencyDto)}`)
        if (await this.getByTitle(agencyDto.title)) {
            throw new ConflictException("Cette agence existe déja !");
        }
        
        let agencyToCreate = AgencyMapper.toEntity(agencyDto)
        return await this.userRepository.save(agencyToCreate);
        
    }



    async update(id : number , agencyDto : CreateAgencyDto) : Promise<AgencyDto>  {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Cet agency n'existe pas !");
        }

        foundAgency.title = agencyDto.title ?? foundAgency.title ;
        foundAgency.contact = agencyDto.contact  ?? foundAgency.contact  ;
        foundAgency.establismentDate = agencyDto.establismentDate  ?? foundAgency.establismentDate  ;
        foundAgency.email = agencyDto.email  ?? foundAgency.email  ;
        foundAgency.description = agencyDto.description  ?? foundAgency.description  ;
        
        const result = await this.userRepository.save(foundAgency);
        return AgencyMapper.toDto(result)
    }


    async updateAgencyStatus(id : number, activate : boolean) : Promise<AgencyDto>  {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Cet agency n'existe pas !");
        }

        foundAgency.isActive = activate
        const result = await this.userRepository.save(foundAgency);
        return AgencyMapper.toDto(result)
    }



    async activate(id : number) {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Ce type n'existe pas !");
        }

        foundAgency.isActive = true
        await this.userRepository.save(foundAgency);
    }


    async remove(id : number) {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Ce type n'existe pas !");
        }

        foundAgency.enable = false
        await this.userRepository.save(foundAgency);
    }
}