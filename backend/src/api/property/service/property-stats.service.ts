import {
  BadRequestException,
  Injectable,
  Logger,
} from '@nestjs/common';

import { VisiteRepository } from '../repository/visite.repository';
import { PropertyRepository } from '../repository/property.repository';
import { UserService } from 'src/api/user/service/user.service';
import { PropertyStatsDto } from '../dto/response/property-stats.dto';
import { ReservationRepository } from '../repository/reservation.repository';
import { ReservationStatus } from '../object/reservation-status.object';
import { VisiteStatus } from '../object/visite-status.object';
import { UserType } from 'src/api/user/object/user-type.enum';
import { PropertyService } from './property.service';
import { PropertyCommentRepository } from '../repository/property-comment.repository';

@Injectable()
export class PropertyStatService {
    
  private readonly logger = new Logger(PropertyStatService.name);
  constructor(
    private readonly visiteRepository: VisiteRepository,
    private readonly reservationRepository: ReservationRepository,
    private readonly proprieteRepository: PropertyRepository,
    private readonly propertyService: PropertyService,
    private readonly propertyCommentRepository: PropertyCommentRepository,
  ) {}

 
  getAllPropertyStats(): Promise<PropertyStatsDto> {
    throw new Error("Method not implemented.");
}


  async getPropertyStats(propertyId: string): Promise<PropertyStatsDto> {
    const commentCount = await this.propertyCommentRepository.findByProperty(propertyId) 
    return {
      nbComment : commentCount.length,
      nbReservation : (await this.reservationRepository.findByProperty(propertyId)).length,
      nbVisit : (await this.visiteRepository.findByProperty(propertyId)).length,
    }
}


async getUserPropertyStats(user: any): Promise<PropertyStatsDto> {
  if (user.type == UserType.USER.toLowerCase()) {
    const vreservationCount = await this.reservationRepository.findByVisitor(user.id)
    const vvisitCount = await this.visiteRepository.findByVisitor(user.id)
    const countFavorite = (await this.propertyService.findUserFavoritesProperties(user)).length
    return {
      nbReservation : vreservationCount.length,
      nbVisit : vvisitCount.length,
      nbFavorite : countFavorite   
    }
  }
 
  let propertyCount:any = null
  if (user.isAdminAgency) {
    propertyCount = await this.proprieteRepository.findByOwner(user.id)
  } else {
    propertyCount = await this.proprieteRepository.findByAgency(user.agency)
  }

  const reservationCount = await this.reservationRepository.findByOwner(user.id)
  const reservationCancelledCount = await this.reservationRepository.findByStatus(user.id, ReservationStatus.CANCELLED)
  const visitCount = await this.visiteRepository.findByOwner(user.id)
  const visitCancelledCount = await this.visiteRepository.findByStatus(user.id, VisiteStatus.CANCELLED)
  return {
    nbProperties : propertyCount.length,
    nbReservation : reservationCount.length,
    nbVisit : visitCount.length,
    nbCancelReservation : reservationCancelledCount.length,
    nbCancelVisit : visitCancelledCount.length,

  }
}



}
