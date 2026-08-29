import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "../dto/request/create-user.dto";
import { PasswordService } from "../../../common/service/password.service";
import { UserMapper } from "../mapper/user.mapper";
import { UserDto } from "../dto/response/user.dto";
import { UserEntity } from "../model/user.model";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserType } from "../object/user-type.enum";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";
import { AgencyEntity } from "../model/agency.model";
import { AgencyService } from "./agency.service";



@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  constructor(
    @InjectRepository(UserEntity)
    private userRepository : Repository<UserEntity>,
    private readonly agencyService: AgencyService,
    private readonly passwordService: PasswordService,
  ) {}


  async getByContact(contact : string) {
    this.logger.log(`Check user by contact : ${contact}`)
    return await this.userRepository.findOne({ where : { contact } });
  }


  async getByEmail(email : string) {
    this.logger.log(`Check user by email : ${email}`)
    return await this.userRepository.findOne({ where : { email } });
  }


  async getById(id : number) {
    this.logger.log(`Check user by id : ${id}`)
    return await this.userRepository.findOne({ where : { id } });
}




  async create(createUserDto: CreateUserDto): Promise<UserDto> {
    this.logger.log(`-- Start User creation process for User : ${JSON.stringify(createUserDto)}`)
    
    if (await this.getByContact(createUserDto.contact) || await this.getByEmail(createUserDto.email)) {
      throw new ConflictException("Cet utilisateur existe déja !");
    }

    let { agency , ...userToCreate } = createUserDto
    let user = UserMapper.toEntity(userToCreate)
    
    if (userToCreate.userType == UserType.AGENT ) {
      this.logger.log(` User is Agent, process Agency creation or add `)
      const newAgency = await this.findOrCreateAgency(agency)
      user.agency = newAgency
      user.adminAgency = !newAgency.isActive
    } 

    this.logger.log(` *** Ready to Encrypt User Password *** `)

    const hashedPassword = await this.passwordService.hashPassword(createUserDto.password);
    const finalUser = {
      ...user,
      password: hashedPassword,
    };

    this.logger.debug(` Show final User before creation : ${JSON.stringify(finalUser)}`) 
    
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
    const relations = ["agency"];
    const query = { where : { enable : true }, relations };
    this.logger.log(` - Query : ${JSON.stringify(query)}`)
        
    return (await this.userRepository.find(query)).map(item => UserMapper.toDto(item));
  }


  async findOne(id: number): Promise<UserDto> {
    this.logger.log(` - Find one user with Id ${id} - `)
    const relations = ["agency"];
    const query = { where : { enable : true, id }, relations };
    this.logger.log(` - Query : ${JSON.stringify(query)}`)
   
    const result = await this.userRepository.findOne(query);

    this.logger.debug(` - Result After Request Is : ${JSON.stringify(result)} - `)
    if (!result || !result.enable) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return UserMapper.toDto(result);
  }



  async remove(id : number) {
    let foundUser = await this.getById(id)
    if (!foundUser) {
        throw new NotFoundException("Ce user n'existe pas !");
    }

    foundUser.enable = false
    await this.userRepository.save(foundUser);
}
}
