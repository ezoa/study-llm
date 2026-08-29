import { BadRequestException, Injectable, Logger, NotFoundException } from "@nestjs/common";

import { Types } from "mongoose";
import { PropertyCommentDto } from "../dto/response/property-comment.dto";
import { PropertyCommentMapper } from "../mapper/property-comment.mapper";
import { PropertyCommentRepository } from "../repository/property-comment.repository";
import { CreateCommentDto } from "../dto/request/create-comment.dto";
import { PropertyRepository } from "../repository/property.repository";
import { UserService } from "src/api/user/service/user.service";



@Injectable()
export class PropertyCommentService {

  private readonly logger = new Logger(PropertyCommentService.name);
  constructor(
    private readonly commentRepository: PropertyCommentRepository,
    private readonly proprieteRepository: PropertyRepository,
    private readonly userService: UserService,
  ) {}

  async create(user : any, createPropertyCommentDto: CreateCommentDto): Promise<PropertyCommentDto> {
    this.logger.log(` *** PropertyComment Creation Process started with data ; ${JSON.stringify(createPropertyCommentDto)} *** `)
    
    const { propertyId } = createPropertyCommentDto
    
    this.logger.log(` Search property with ID : ${propertyId} `) ;

    const property = await this.proprieteRepository.findOne(propertyId); 
    if (!property) {
      throw new NotFoundException(`Property with ID ${propertyId} not found`);
    }

    const userInfo = await this.userService.findOne(user.id)

    const newPropertyComment = {
      ...createPropertyCommentDto,
      property: property.id,
      userInfo: userInfo
    }
    this.logger.log(` Ready to store comment: ${newPropertyComment} `) ;
    
    return PropertyCommentMapper.toDto(await this.commentRepository.create(newPropertyComment));
  }


  async findAll(propertyId? : string): Promise<PropertyCommentDto[]> {    
    return (await this.commentRepository.findAll(propertyId))
      .map(item => PropertyCommentMapper.toDto(item));
  }


  async findOne(id: string): Promise<PropertyCommentDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.commentRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`PropertyComment with ID ${id} not found`);
    }
    return PropertyCommentMapper.toDto(user);
  }

  

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    
    await this.findOne(id);
    await this.commentRepository.remove(id);
  }


  
}
