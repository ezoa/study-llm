import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { AdminRepository } from "../repository/admin.repository";
import { CreateAdminDto } from "../dto/request/create-admin.dto";
import { PasswordService } from "../../../common/service/password.service";
import { Types } from "mongoose";
import { AdminMapper } from "../mapper/admin.mapper";
import { AdminDto } from "../dto/response/admin.dto";



@Injectable()
export class AdminService {
  constructor(
    private readonly adminRepository: AdminRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async create(createAdminDto: CreateAdminDto): Promise<AdminDto> {
    const existingAdmin = await this.adminRepository.findByEmail(createAdminDto.email);
    if (existingAdmin) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await this.passwordService.hashPassword(createAdminDto.password);
    const adminToCreate = {
      ...createAdminDto,
      password: hashedPassword,
    };
    
    return AdminMapper.toDto(await this.adminRepository.create(adminToCreate));
  }

  async findAll(): Promise<AdminDto[]> {
    return (await this.adminRepository.findAll()).map(item => AdminMapper.toDto(item));
  }

  async findOne(id: string): Promise<AdminDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const admin = await this.adminRepository.findOne(id);
    if (!admin || !admin.enable) {
      throw new NotFoundException(`Admin with ID ${id} not found`);
    }
    return AdminMapper.toDto(admin);
  }

  async update(id: string, updateAdminDto: CreateAdminDto): Promise<AdminDto> {
    const admin = await this.findOne(id);

    if (updateAdminDto.email && updateAdminDto.email !== admin.email) {
      const existingAdmin = await this.adminRepository.findByEmail(updateAdminDto.email);
      if (existingAdmin) {
        throw new ConflictException('Email already exists');
      }
    }

    return  AdminMapper.toDto(await this.adminRepository.update(id, updateAdminDto));
  }

  async remove(id: string): Promise<void> {
   
    await this.findOne(id);
    await this.adminRepository.remove(id);
  }
}
