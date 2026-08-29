import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { UserRepository } from "../repository/user.repository";
import { CreateUserDto } from "../dto/request/create-user.dto";
import { PasswordService } from "./password.service";
import { Types } from "mongoose";
import { UserMapper } from "../mapper/user.mapper";
import { UserDto } from "../dto/response/user.dto";



@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserDto> {
    const existingUser = await this.userRepository.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await this.passwordService.hashPassword(createUserDto.password);
    const userToCreate = {
      ...createUserDto,
      password: hashedPassword,
    };
    
    return UserMapper.toDto(await this.userRepository.create(userToCreate));
  }

  async findAll(): Promise<UserDto[]> {
    return (await this.userRepository.findAll()).map(item => UserMapper.toDto(item));
  }

  async findOne(id: string): Promise<UserDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.userRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return UserMapper.toDto(user);
  }

  async update(id: string, updateUserDto: CreateUserDto): Promise<UserDto> {
    const user = await this.findOne(id);

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.userRepository.findByEmail(updateUserDto.email);
      if (existingUser) {
        throw new ConflictException('Email already exists');
      }
    }

    return  UserMapper.toDto(await this.userRepository.update(id, updateUserDto));
  }

  async remove(id: string): Promise<void> {
   
    await this.findOne(id);
    await this.userRepository.remove(id);
  }
}
