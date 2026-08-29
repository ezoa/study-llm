import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { AgencyEntity } from '../model/agency.model';
import { AgencyDto } from '../dto/response/agency.dto';
import {
  CreateAgencyAdhesionDto,
  CreateAgencyAdminDto,
  CreateAgencyDto,
} from '../dto/request/create-agency.dto';
import { AgencyMapper } from '../mapper/agency.mapper';
import { UserDto } from '../dto/response/user.dto';
import { AgencyRepository } from '../repository/agency.repository';
import { UserAgencyStatus } from '../object/user-agency-status.enum';
import { AgentRepository } from '../repository/agent.repository';
import { AgentEntity } from '../model/agent.model';
import { AgentMapper } from '../mapper/agent.mapper';

@Injectable()
export class AgencyService {
  private readonly logger = new Logger(AgencyService.name);

  constructor(
    private agencyRepository: AgencyRepository,
    private agentRepository: AgentRepository,
  ) {}

  async getAll(isActive?: boolean): Promise<AgencyDto[]> {
    this.logger.log(
      `-- Start Agency fetching process with activation status : ${isActive}`,
    );
    const results: AgencyEntity[] =
      await this.agencyRepository.findAll(isActive);
    return results.map((agency) => AgencyMapper.toDto(agency));
  }

  async getByTitle(title: string) {
    return await this.agencyRepository.findByTitle(title);
  }

  async getById(id: string) {
    return await this.agencyRepository.findOne(id);
  }

  async findOne(id: string): Promise<AgencyDto> {
    const result = await this.agencyRepository.findOne(id);
    return AgencyMapper.toDto(result);
  }

  async createAdhesion(
    user: any,
    agencyDto: CreateAgencyAdhesionDto,
  ): Promise<AgencyDto> {
    const userId = user.id;
    this.logger.log(
      `-- Start user adhesion process for Agency : ${JSON.stringify(agencyDto)}`,
    );
    const agency = await this.getById(agencyDto.agency);
    if (!agency) {
      this.logger.log(`-- Agency with id :  ${agencyDto.agency} not found `);
      throw new ConflictException("Cette agence N'existe déja !");
    }
    const userFound = await this.agentRepository.findOne(userId);
    this.logger.log(`-- User found  : ${JSON.stringify(userFound)}`);

    userFound.agency = agency;
    userFound.agencyStatus = UserAgencyStatus.PENDING;
    const result = await this.agentRepository.updateEntity(userId, userFound);
    this.logger.log(`-- User infos after adhesion : ${JSON.stringify(result)}`);
    return AgencyMapper.toDto(agency);
  }

  async findAgenceUsers(
    id: string,
    status?: UserAgencyStatus,
  ): Promise<UserDto[]> {
    this.logger.log(
      `-- Start Agency Users fetching process for agency with ID : ${id} and status : ${status}`,
    );

    const results: AgentEntity[] = await this.agentRepository.findByAgency(
      id,
      status,
    );
    if (!results) {
      throw new NotFoundException('Aucun utilisateur trouvé pour cette agence');
    }
    this.logger.log(
      `-- Found ${results.length} users for agency with ID : ${id}`,
    );
    return results.map((user) => AgentMapper.toDto(user));
  }

  async findAgencymembersForUser(user: any): Promise<UserDto[]> {
    this.logger.log(
      `Recuperer les agents de l'agence de l'user connecté : ${JSON.stringify(user)}`,
    );
    const agence: AgencyEntity = await this.agencyRepository.findOne(
      user.agency,
    );
    if (!agence) {
      this.logger.log(`Agence not Found with id ${user.agency} `);
      throw new NotFoundException("L'agence n'a pas été trouvé");
    }
    if (user.isAdminAgency) {
      this.logger.log(
        `Retourner zous  user de l'agence ${JSON.stringify(agence)}`,
      );
      const results: AgentEntity[] = await this.agentRepository.findByAgency(
        user.agency,
      );
      if (!results) {
        throw new NotFoundException(
          'Aucun utilisateur trouvé pour cette agence',
        );
      }
      this.logger.log(
        `-- Found ${results.length} users for agency with ID : ${user.agency}`,
      );
      return results.map((user) => AgentMapper.toDto(user));
    } else {
      this.logger.log(`Retourner cet user `);
      const me = AgentMapper.toDto(await this.agentRepository.findOne(user.id));
      return [me];
    }
  }

  async findForUser(user: any): Promise<AgencyDto> {
    this.logger.log(
      `Recuperer l'agence de l'user connecté : ${JSON.stringify(user)}`,
    );

    const agence: AgencyEntity = await this.agencyRepository.findOne(
      user.agency,
    );
    if (!agence) {
      this.logger.log(`Agence not Found with id ${user.agency} `);
      throw new NotFoundException("L'agence n'a pas été trouvé");
    }
    this.logger.log(`-- Found ${JSON.stringify(agence)} `);
    return AgencyMapper.toDto(agence);
  }

  async create(agencyDto: CreateAgencyDto): Promise<AgencyDto> {
    this.logger.log(
      `-- Start Agency creation process for Agency : ${JSON.stringify(agencyDto)}`,
    );
    if (await this.getByTitle(agencyDto.title)) {
      throw new ConflictException('Cette agence existe déja !');
    }
    const result = await this.agencyRepository.create(agencyDto);
    this.logger.log(
      `Created Agency is: ${JSON.stringify(result)}`,
    );
    return AgencyMapper.toDto(result);
  }


  async inProcessCreation(agencyDto: CreateAgencyDto): Promise<AgencyEntity> {
    this.logger.log(
      `-- Start Agency background creation for Agency : ${JSON.stringify(agencyDto)}`,
    );
    if (await this.getByTitle(agencyDto.title)) {
      throw new ConflictException('Cette agence existe déja !');
    }
    return await this.agencyRepository.create(agencyDto);
  }

  async update(id: string, agencyDto: CreateAgencyDto): Promise<AgencyDto> {
    let foundAgency = await this.getById(id);
    if (!foundAgency) {
      throw new NotFoundException("Cet agency n'existe pas !");
    }

    foundAgency.title = agencyDto.title ?? foundAgency.title;
    foundAgency.contact = agencyDto.contact ?? foundAgency.contact;
    foundAgency.establismentDate =
      agencyDto.establismentDate ?? foundAgency.establismentDate;
    foundAgency.email = agencyDto.email ?? foundAgency.email;
    foundAgency.description = agencyDto.description ?? foundAgency.description;
    foundAgency.agencyType = agencyDto.agencyType ?? foundAgency.agencyType;
    foundAgency.promotionCompany = agencyDto.promotionCompany ?? foundAgency.promotionCompany;

    const result = await this.agencyRepository.updateEntity(id, foundAgency);
    return AgencyMapper.toDto(result);
  }

  async updateAgencyStatus(id: string, activate: boolean): Promise<AgencyDto> {
    let foundAgency = await this.getById(id);
    if (!foundAgency) {
      throw new NotFoundException("Cet agency n'existe pas !");
    }

    foundAgency.isActive = activate;
    const result = await this.agencyRepository.updateEntity(id, foundAgency);
    return AgencyMapper.toDto(result);
  }

  async updateUserAgencyStatus(
    id: string,
    user: string,
    activate: boolean,
  ): Promise<UserDto> {
    let foundAgency = await this.getById(id);
    if (!foundAgency) {
      throw new NotFoundException("Cet agency n'existe pas !");
    }

    let foundUser = await this.agentRepository.findOneByAgency(user, id);
    if (!foundUser || foundUser.length != 1) {
      throw new NotFoundException('Utilisateur non trouvé !');
    }

    let myAgent = foundUser[0];
    myAgent.agencyStatus = activate
      ? UserAgencyStatus.ACCEPTED
      : UserAgencyStatus.REFUSED;
    const result = await this.agentRepository.updateEntity(user, myAgent);
    return AgentMapper.toDto(result);
  }

  async activate(id: string) {
    let foundAgency = await this.getById(id);
    if (!foundAgency) {
      throw new NotFoundException("Ce type n'existe pas !");
    }

    foundAgency.isActive = true;
    await this.agencyRepository.updateEntity(id, foundAgency);
  }

  async remove(id: string) {
    let foundAgency = await this.findOne(id);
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
      inactiveAgencies: inactiveAgencies.length,
    };
  }
}
