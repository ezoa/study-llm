import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from '../dto/request/create-user.dto';
import { PasswordService } from '../../../common/service/password.service';
import { UserMapper } from '../mapper/user.mapper';
import { UserDto } from '../dto/response/user.dto';
import { UserType } from '../object/user-type.enum';
import {
  CreateAgencyAdminDto,
  CreateAgencyDto,
} from '../dto/request/create-agency.dto';
import { AgencyEntity } from '../model/agency.model';
import { AgencyService } from './agency.service';
import { UserRepository } from '../repository/user.repository';
import { UserStatsDto } from '../dto/response/user-stat.dto';
import { UserAgencyStatus } from '../object/user-agency-status.enum';
import { generateOTP } from 'src/common/helper/functions.helper';
import { UserSearchObject } from '../object/filters.object';
import { Pager } from 'src/common/objects/pager';
import { Types } from 'mongoose';
import { AgencyDto } from '../dto/response/agency.dto';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  constructor(
    private userRepository: UserRepository,
    private readonly agencyService: AgencyService,
    private readonly passwordService: PasswordService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserDto> {
    this.logger.log(
      `-- Start User creation process for User : ${JSON.stringify(createUserDto)}`,
    );

    if (await this.userRepository.findByContact(createUserDto.contact)) {
      throw new ConflictException('Cet utilisateur existe déja !');
    }

    let { agency, ...userToCreate } = createUserDto;

    let adminAgency = false;
    let finalAgency = null;
    let finalAgencyStatus = null;
    if (userToCreate.userType == UserType.AGENT) {
      this.logger.log(` User is Agent, process Agency creation or add `);
      if (agency) {
        const newAgency = await this.findOrCreateAgency(agency);
        finalAgency = newAgency;
        adminAgency = !newAgency.isActive;
        finalAgencyStatus = newAgency.isActive
          ? UserAgencyStatus.PENDING
          : UserAgencyStatus.ACCEPTED;
      }
    }

    this.logger.log(` *** Ready to Encrypt User Password *** `);

    const hashedPassword = await this.passwordService.hashPassword(
      createUserDto.password,
    );
    const OTP = generateOTP(6);
    const finalUser: CreateUserDto = {
      ...createUserDto,
      agency: finalAgency,
      adminAgency: adminAgency,
      agencyStatus: finalAgencyStatus,
      password: hashedPassword,
      otp: OTP,
    };

    this.logger.debug(
      ` Show final User before creation : ${JSON.stringify(finalUser)}`,
    );

    // envoi du SMS

    return UserMapper.toDto(await this.userRepository.create(finalUser));
  }

  async createClient(createUserDto: CreateUserDto): Promise<UserDto> {
    this.logger.log(
      `-- Start User creation client process  : ${JSON.stringify(createUserDto)}`,
    );

    if (await this.userRepository.findByContact(createUserDto.contact)) {
      throw new ConflictException('Cet utilisateur existe déja !');
    }

    let { agency, ...userToCreate } = createUserDto;
    this.logger.log(` *** Ready to Encrypt User Password *** `);

    const hashedPassword = await this.passwordService.hashPassword(
      createUserDto.password,
    );
    const OTP = generateOTP(6);
    const finalUser: CreateUserDto = {
      ...userToCreate,
      userType: UserType.USER,
      password: hashedPassword,
      otp: OTP,
    };

    this.logger.debug(
      ` Show final User before creation : ${JSON.stringify(finalUser)}`,
    );

    // envoi du SMS

    return UserMapper.toDto(await this.userRepository.create(finalUser));
  }

  async createAgent(createUserDto: CreateUserDto): Promise<UserDto> {
    this.logger.log(
      `-- Start User creation agent process  : ${JSON.stringify(createUserDto)}`,
    );

    if (await this.userRepository.findByContact(createUserDto.contact)) {
      throw new ConflictException('Cet utilisateur existe déja !');
    }

    let { agency, ...userToCreate } = createUserDto;
    this.logger.log(` *** Ready to Encrypt User Password *** `);

    const hashedPassword = await this.passwordService.hashPassword(
      createUserDto.password,
    );
    const OTP = generateOTP(6);
    const finalUser: CreateUserDto = {
      ...userToCreate,
      userType: UserType.AGENT,
      password: hashedPassword,
      otp: OTP,
    };

    this.logger.debug(
      ` Show final User before creation : ${JSON.stringify(finalUser)}`,
    );

    // envoi du SMS

    return UserMapper.toDto(await this.userRepository.create(finalUser));
  }

  async update(id: string, updateTypeDto: CreateUserDto): Promise<UserDto> {
    const oldUser = await this.findOne(id);

    if (updateTypeDto.contact && updateTypeDto.contact !== oldUser.contact) {
      const existingType = await this.userRepository.findByContact(
        updateTypeDto.contact,
      );
      if (existingType) {
        throw new ConflictException('Type already exists');
      }
    }

    oldUser.lastName = updateTypeDto.lastName;
    oldUser.firstName = updateTypeDto.firstName;
    oldUser.contact = updateTypeDto.contact;

    return UserMapper.toDto(
      await this.userRepository.update(id, updateTypeDto),
    );
  }

  async findOrCreateAgency(agency: CreateAgencyDto): Promise<AgencyEntity> {
    if (agency.id) {
      return await this.agencyService.getById(agency.id);
    } else {
      return await this.agencyService.inProcessCreation(agency);
    }
  }

  async listUsers(filters: UserSearchObject): Promise<Pager<UserDto>> {
    this.logger.log(` ** Searching for all users ** `);

    const query: any = {
      page: filters.page,
      limit: filters.limit,
      enable: true,
    };
    if (filters.type) {
      query['userType'] =
        filters.type === UserType.USER ? UserType.USER : UserType.AGENT;
    }
    const sort: any = {};
    if (filters.sortBy) {
      sort[filters.sortBy] = filters.sortOrder === 'desc' ? -1 : 1;
    }

    this.logger.log(
      ` ** Filters are : ${JSON.stringify(query)} and sort is : ${JSON.stringify(sort)} ** `,
    );

    const [data, total] = await Promise.all([
      this.userRepository.pageSearch(query, sort),
      this.userRepository.count(query),
    ]);

    let users = data.map((item) => UserMapper.toDto(item));

    this.logger.log(` Found ${users.length} users `);

    return {
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(total / filters.limit),
      data: users,
    };
  }

  async findAll(): Promise<UserDto[]> {
    this.logger.log(` - Fetch all users from the database - `);
    return (await this.userRepository.findAll()).map((item) =>
      UserMapper.toDto(item),
    );
  }

  async findOne(id: string): Promise<UserDto> {
    this.logger.log(` - Find one user with Id ${id} - `);

    const result = await this.userRepository.findOne(id);

    this.logger.debug(
      ` - Result After Request Is : ${JSON.stringify(result)} - `,
    );
    if (!result || !result.enable) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return UserMapper.toDto(result);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.userRepository.remove(id);
  }

  async upgradeToAgent(id: string): Promise<void> {
    this.logger.log(` - Find one user with Id ${id} - `);

    const result = await this.userRepository.findOne(id);

    this.logger.debug(
      ` - Result After Request Is : ${JSON.stringify(result)} - `,
    );
    if (!result || !result.enable) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    const newAgent = await this.userRepository.changeUsertype(
      id,
      UserType.AGENT,
    );
    this.logger.debug(`updating user UserType Finished  `);
  }

  async getAdminStats(): Promise<any> {
    const { activeAgencies, inactiveAgencies } =
      await this.agencyService.getStats();
    let result: any = {
      nbAgencies: activeAgencies,
      nbAgenciesInPending: inactiveAgencies,
      nbAgent: await this.userRepository.countAgents(),
      nbAgentNotInAgency: await this.userRepository.countFreeAgents(),
      nbLoginLastWeek: await this.userRepository.countLoginLastWeek(),
      nbVisitor: await this.userRepository.countVisitor(),
    };

    this.logger.debug(
      ` - Result After Request Is : ${JSON.stringify(result)} - `,
    );
    return result;
  }

  async getUserStats(user: any): Promise<any> {
    const userData = await this.userRepository.findOne(user.id);
    const result = await this.agencyService.findAgenceUsers(
      UserMapper.toDto(userData).agency.id,
    );

    this.logger.debug(
      ` - Result After Request Is : ${JSON.stringify(result)} - `,
    );
    return {
      nbAgent: result.length,
    };
  }

  async createAdminAgency(agencyDto: CreateAgencyAdminDto): Promise<UserDto> {
    this.logger.log(
      `-- Start Agency creation process for Agency : ${JSON.stringify(agencyDto)}`,
    );
    if (await this.agencyService.getByTitle(agencyDto.title)) {
      throw new ConflictException('Cette agence existe déja !');
    }
    const {
      agencyContact,
      agencyEmail,
      title,
      description,
      establismentDate,
      ...adminAgency
    } = agencyDto;
    // creation du user ;
    const user = await this.create({
      ...adminAgency,
      userType: UserType.AGENT,
      agency: {
        description,
        establismentDate,
        title,
        contact: agencyContact,
        email: agencyEmail,
        isActive: false,
        onlyPromotion: false,
      },
    } as CreateUserDto);

    this.logger.log(`User creation ok | result :  ${JSON.stringify(user)}`);

    return user;
  }
}
