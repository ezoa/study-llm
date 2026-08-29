import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "../dto/request/create-user.dto";
import { PasswordService } from "../../../common/service/password.service";
import { UserMapper } from "../mapper/user.mapper";
import { UserDto } from "../dto/response/user.dto";
import { UserType } from "../object/user-type.enum";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";
import { AgencyEntity } from "../model/agency.model";
import { AgencyService } from "./agency.service";
import { UserRepository } from "../repository/user.repository";
import { UserStatsDto } from "../dto/response/user-stat.dto";
import { UserAgencyStatus } from "../object/user-agency-status.enum";
import { generateOTP } from "src/common/helper/functions.helper";



@Injectable()
export class UserService {
  
  private readonly logger = new Logger(UserService.name);
  constructor(
    private userRepository : UserRepository,
    private readonly agencyService: AgencyService,
    private readonly passwordService: PasswordService,
  ) {}


  

  async create(createUserDto: CreateUserDto): Promise<UserDto> {
    this.logger.log(`-- Start User creation process for User : ${JSON.stringify(createUserDto)}`)
    
    if (await this.userRepository.findByContact(createUserDto.contact)) {
      throw new ConflictException("Cet utilisateur existe déja !");
    }

    let { agency , ...userToCreate } = createUserDto
    
    let adminAgency = false ;
    let finalAgency = null;
    let finalAgencyStatus = null;
    if (userToCreate.userType == UserType.AGENT ) {
      this.logger.log(` User is Agent, process Agency creation or add `)
      if (agency) {
        const newAgency = await this.findOrCreateAgency(agency)
        finalAgency = newAgency
        adminAgency = !newAgency.isActive
        finalAgencyStatus = newAgency.isActive ? UserAgencyStatus.PENDING : UserAgencyStatus.ACCEPTED
      }
    } 

    this.logger.log(` *** Ready to Encrypt User Password *** `)

    const hashedPassword = await this.passwordService.hashPassword(createUserDto.password);
    const OTP = generateOTP(6)
    const finalUser : CreateUserDto = {
      ...createUserDto,
      agency: finalAgency,
      adminAgency : adminAgency,
      agencyStatus: finalAgencyStatus,
      password: hashedPassword,
      otp: OTP

    };

    this.logger.debug(` Show final User before creation : ${JSON.stringify(finalUser)}`) 

    // envoi du SMS
    
    return UserMapper.toDto(await this.userRepository.create(finalUser));
  }


  async findOrCreateAgency( agency : CreateAgencyDto) : Promise<AgencyEntity> {
    if (agency.id) {
      return await this.agencyService.getById(agency.id);
    } else {
      return await this.agencyService.inProcessCreation(agency)
    }
  } 



  async findAll(): Promise<UserDto[]> {
    this.logger.log(` - Fetch all users from the database - `)       
    return (await this.userRepository.findAll()).map(item => UserMapper.toDto(item));
  }


  async findOne(id: string): Promise<UserDto> {
    this.logger.log(` - Find one user with Id ${id} - `)
   
    const result = await this.userRepository.findOne(id);

    this.logger.debug(` - Result After Request Is : ${JSON.stringify(result)} - `)
    if (!result || !result.enable) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return UserMapper.toDto(result);
  }



  async remove(id : string) {
    await this.findOne(id)
    await this.remove(id)  
  }



  async getAdminStats(): Promise<UserStatsDto> {
    const { activeAgencies , inactiveAgencies } = await this.agencyService.getStats()
    let result : UserStatsDto = {
     nbAgencies: activeAgencies,
     nbAgenciesInPending : inactiveAgencies,
     nbAgent: await this.userRepository.countAgents(),
     nbAgentNotInAgency: await this.userRepository.countFreeAgents(),
     nbLoginLastWeek : await this.userRepository.countLoginLastWeek(),
     nbVisitor : await this.userRepository.countVisitor()
    }

    this.logger.debug(` - Result After Request Is : ${JSON.stringify(result)} - `)
    return result;
  }



  async getUserStats(user: any): Promise<UserStatsDto> {
    const userData = await this.userRepository.findOne(user.id)
    const result = await this.agencyService.findAgenceUsers(UserMapper.toDto(userData).agency.id)

    this.logger.debug(` - Result After Request Is : ${JSON.stringify(result)} - `)
    return {
      nbAgent: result.length
    };
  }

}
