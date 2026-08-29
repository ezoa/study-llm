import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { Types } from 'mongoose';
import { VisiteDto } from '../dto/response/visite.dto';
import { VisiteMapper } from '../mapper/visite.mapper';
import { VisiteRepository } from '../repository/visite.repository';
import {
  CreateVisiteDto,
  UpdateVisiteDto,
} from '../dto/request/create-visite.dto';
import { PropertyRepository } from '../repository/property.repository';
import { VisiteStatus } from '../object/visite-status.object';
import { UserService } from 'src/api/user/service/user.service';
import { UserType } from 'src/api/user/object/user-type.enum';
import { Pager } from 'src/common/objects/pager';
import { VisitSearchObject } from '../object/filters.object';

@Injectable()
export class VisiteService {
  private readonly logger = new Logger(VisiteService.name);
  constructor(
    private readonly visiteRepository: VisiteRepository,
    private readonly proprieteRepository: PropertyRepository,
    private readonly userService: UserService,
  ) {}

  async create(
    user: any,
    createVisiteDto: CreateVisiteDto,
  ): Promise<VisiteDto> {
    this.logger.log(
      ` *** Visite Creation Process started with data ; ${JSON.stringify(createVisiteDto)} *** `,
    );

    const { propertyId } = createVisiteDto;

    this.logger.log(` Search property with ID : ${propertyId} `);

    const property = await this.proprieteRepository.findOne(propertyId);
    if (!property) {
      throw new NotFoundException(`Property with ID ${propertyId} not found`);
    }

    const userInfo = await this.userService.findOne(user.id);

    const newVisite = {
      ...createVisiteDto,
      property: property.id,
      status: VisiteStatus.NEW,
      userInfo: userInfo,
      owner : property.ownerId
    };

    return VisiteMapper.toDto(await this.visiteRepository.create(newVisite));
  }

  async findAll(user?: any): Promise<VisiteDto[]> {
    if (user && user.type === UserType.USER.toLowerCase()) {
      return (await this.visiteRepository.findByVisitor(user.id)).map((item) =>
        VisiteMapper.toDto(item),
      );
    } else if (user && user.type === UserType.AGENT.toLowerCase()) {
      return (await this.visiteRepository.findByOwner(user.id)).map((item) =>
        VisiteMapper.toDto(item),
      );
    }
    return (await this.visiteRepository.findAll()).map((item) =>
      VisiteMapper.toDto(item),
    );
  }




  async findAllForAdmin(filters: VisitSearchObject, user?: any): Promise<Pager<VisiteDto>> {
    const query: any = {
      page: filters.page,
      limit: filters.limit,
      enable: true,
    };
    if (filters.status) query.status = filters.status;
    if (filters.date) query.wishDate = { $gte : filters.date } ;
    const sort: any = {};
    if (filters.sortBy) {
      sort[filters.sortBy] = filters.sortOrder === 'desc' ? -1 : 1;
    }

    this.logger.log(
      ` ** Filters are : ${JSON.stringify(query)} and sort is : ${JSON.stringify(sort)} ** `,
    );
    const [data, total] = await Promise.all([
      this.visiteRepository.searchAll(query, sort),
      this.visiteRepository.count(query),
    ]);
    return {
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(total / filters.limit),
      data: data.map(item => VisiteMapper.toDto(item) ),
    };
   
  }

  async findOne(id: string): Promise<VisiteDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const visite = await this.visiteRepository.findOne(id);
    if (!visite || !visite.enable) {
      throw new NotFoundException(`Visite with ID ${id} not found`);
    }
    return VisiteMapper.toDto(visite);
  }



  async checkForUser(user: any , id: string): Promise<VisiteDto> {
    const visit = await this.visiteRepository.findByVisitorAndProperty(id, user.sub);
    if (!visit || visit.length == 0) {
      throw new NotFoundException(`Visite with ID ${id} not found`);
    }
    return VisiteMapper.toDto(visit.at(0));
  }



  
  async update(id: string, updateTypeDto: UpdateVisiteDto): Promise<VisiteDto> {
    const visite = await this.findOne(id);
    visite.wishDate = updateTypeDto.wishDate;
    visite.description = updateTypeDto.description;
    visite.status = VisiteStatus.UPDATED;
    visite.property = visite.property.id;

    return VisiteMapper.toDto(
      await this.visiteRepository.update(id, VisiteMapper.toEntity(visite)),
    );
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    await this.findOne(id);
    await this.visiteRepository.remove(id);
  }
}
