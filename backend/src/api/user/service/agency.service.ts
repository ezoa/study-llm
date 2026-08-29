import { ConflictException, Injectable, Logger, NotFoundException } from "@nestjs/common";

import { AgencyEntity } from "../model/agency.model";
import { AgencyDto } from "../dto/response/agency.dto";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";
import { AgencyMapper } from "../mapper/agency.mapper";
import { UserDto } from "../dto/response/user.dto";
import { UserEntity } from "../model/user.model";
import { UserMapper } from "../mapper/user.mapper";
import { AgencyRepository } from "../repository/agency.repository";
import { UserRepository } from "../repository/user.repository";
import { UserAgencyStatus } from "../object/user-agency-status.enum";

@Injectable()
export class AgencyService {
    private readonly logger = new Logger(AgencyService.name);

    constructor(
        private agencyRepository : AgencyRepository,
        private userRepository : UserRepository,
    ) {}


    async getAll(isActive?: boolean)  : Promise<AgencyDto[]>  {
        this.logger.log(`-- Start Agency fetching process with activation status : ${isActive}`)  
        const results : AgencyEntity[] = await this.agencyRepository.findAll(isActive);
        return results.map(agency => AgencyMapper.toDto(agency))
    }



    async getByTitle(title : string) {
        return await this.agencyRepository.findByTitle(title);
    }

    async getById(id : string) {
        return await this.agencyRepository.findOne(id);
    }


    
    async findOne(id : string) : Promise<AgencyDto> {
        const result = await this.agencyRepository.findOne(id);
        return AgencyMapper.toDto(result)
    }


    async findAgenceUsers(id: string, status?: UserAgencyStatus)  : Promise<UserDto[]>  {
        this.logger.log(`-- Start Agency Users fetching process for agency with ID : ${id} and status : ${status}`)
    
        const results : UserEntity[] = await this.userRepository.findByAgency(id, status);
        if (!results) {
            throw new NotFoundException("Aucun utilisateur trouvé pour cette agence");
        }
        this.logger.log(`-- Found ${results.length} users for agency with ID : ${id}`)
        return results.map(user => UserMapper.toDto(user))
    }

    

    async create(agencyDto : CreateAgencyDto)  : Promise<AgencyDto>  {
        this.logger.log(`-- Start Agency creation process for Agency : ${JSON.stringify(agencyDto)}`)
        if (await this.getByTitle(agencyDto.title)) {
            throw new ConflictException("Cette agence existe déja !");
        }
        const result = await this.agencyRepository.create(agencyDto);
        return AgencyMapper.toDto(result)
    }


    async inProcessCreation(agencyDto : CreateAgencyDto)  : Promise<AgencyEntity>  {
        this.logger.log(`-- Start Agency background creation for Agency : ${JSON.stringify(agencyDto)}`)
        if (await this.getByTitle(agencyDto.title)) {
            throw new ConflictException("Cette agence existe déja !");
        }
        return await this.agencyRepository.create(agencyDto);
        
    }



    async update(id : string , agencyDto : CreateAgencyDto) : Promise<AgencyDto>  {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Cet agency n'existe pas !");
        }

        foundAgency.title = agencyDto.title ?? foundAgency.title ;
        foundAgency.contact = agencyDto.contact  ?? foundAgency.contact  ;
        foundAgency.establismentDate = agencyDto.establismentDate  ?? foundAgency.establismentDate  ;
        foundAgency.email = agencyDto.email  ?? foundAgency.email  ;
        foundAgency.description = agencyDto.description  ?? foundAgency.description  ;
        
        const result = await this.agencyRepository.updateEntity(id, foundAgency);
        return AgencyMapper.toDto(result)
    }


    async updateAgencyStatus(id : string, activate : boolean) : Promise<AgencyDto>  {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Cet agency n'existe pas !");
        }

        foundAgency.isActive = activate
        const result = await this.agencyRepository.updateEntity(id, foundAgency);
        return AgencyMapper.toDto(result)
    }


    async updateUserAgencyStatus(id : string, user:string ,  activate : boolean) : Promise<UserDto>  {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Cet agency n'existe pas !");
        }

        let foundUser = await this.userRepository.findOneByAgency(user, id)
        if (!foundUser || foundUser.length != 1) {
            throw new NotFoundException("Utilisateur non trouvé !");
        }

        let myAgent = foundUser[0]
        myAgent.agencyStatus = activate ? UserAgencyStatus.ACCEPTED : UserAgencyStatus.REFUSED 
        const result = await this.userRepository.updateEntity(user, myAgent);
        return UserMapper.toDto(result)
    }



    async activate(id : string) {
        let foundAgency = await this.getById(id)
        if (!foundAgency) {
            throw new NotFoundException("Ce type n'existe pas !");
        }

        foundAgency.isActive = true
        await this.agencyRepository.updateEntity(id, foundAgency);
    }


    async remove(id : string) {
        let foundAgency = await this.findOne(id)
        if (!foundAgency) {
            throw new NotFoundException("Ce type n'existe pas !");
        }
        await this.agencyRepository.remove(id);
    }


    async getStats() {
        const activeAgencies = await this.agencyRepository.findAll(true);
        const inactiveAgencies = await this.agencyRepository.findAll(false);
        return {
            activeAgencies: activeAgencies.length,
            inactiveAgencies: inactiveAgencies.length
        };
    }

}