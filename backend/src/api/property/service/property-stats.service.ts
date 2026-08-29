import { BadRequestException, Injectable, Logger } from '@nestjs/common';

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
import { ViewCounterData } from 'src/shared/objects/view-data.object';
import { PropertyViewCountRepository } from '../repository/property-view-count.repository';

@Injectable()
export class PropertyStatService {
  private readonly logger = new Logger(PropertyStatService.name);
  constructor(
    private readonly visiteRepository: VisiteRepository,
    private readonly reservationRepository: ReservationRepository,
    private readonly proprieteRepository: PropertyRepository,
    private readonly propertyService: PropertyService,
    private readonly propertyCommentRepository: PropertyCommentRepository,
    private readonly propertyViewCountRepository: PropertyViewCountRepository,
  ) {}

  async incrementPropertyViews(data: ViewCounterData) {
    this.logger.log(`--- Start count views on property ---`);
    const { propertyId, userId, fingerprint, ip } = data;
    this.logger.log(
      ` Property : [${propertyId}] | user : [${userId}] | fingerprint : [${fingerprint}] |  ip : [${ip}] `,
    );
    const result =
      await this.propertyViewCountRepository.findByPropertyAndAllParams(
        propertyId,
        userId,
        fingerprint,
        ip,
      );

    if (result) {
      this.logger.log(`Force update object with data`);
      await this.propertyViewCountRepository.updateAllParams(
        result._id.toString(),
        userId,
        fingerprint,
        ip,
      );
    } else {
      await this.propertyViewCountRepository.create(
        propertyId,
        userId,
        fingerprint,
        ip,
      );

      await this.propertyService.incrementVues(propertyId);
    }
  }


  
  async findAndCompareExpiryDate(date: Date) {
    this.logger.log(` Fetch Enable views where expiry Date < ${date}  `);
    const views =
      await this.propertyViewCountRepository.findCompareByExpiryDate(date);

    this.logger.log(
      `Found ${views.length} views expiring before ${date}`,
    );
    return views;
  }


  async disable(ids: string[]) {
    this.logger.log(` Disable ids = [ ${ids} ] `);

    ids.map(async (id) => {
      await this.propertyViewCountRepository.remove(id)
      this.logger.log(` Disabled item with id  = [ ${id} ] `);
    })
  }


  getAllPropertyStats(): Promise<PropertyStatsDto> {
    throw new Error('Method not implemented.');
  }

  async getPropertyStats(propertyId: string): Promise<PropertyStatsDto> {
    const commentCount =
      await this.propertyCommentRepository.findByProperty(propertyId);
    return {
      nbComment: commentCount.length,
      nbReservation: (
        await this.reservationRepository.findByProperty(propertyId)
      ).length,
      nbVisit: (await this.visiteRepository.findByProperty(propertyId)).length,
    };
  }

  async getUserPropertyStats(user: any): Promise<PropertyStatsDto> {
    if (user.type == UserType.USER.toLowerCase()) {
      const vreservationCount = await this.reservationRepository.findByVisitor(
        user.id,
      );
      const vvisitCount = await this.visiteRepository.findByVisitor(user.id);
      const countFavorite = (
        await this.propertyService.findUserFavoritesProperties(user)
      ).length;
      return {
        nbReservation: vreservationCount.length,
        nbVisit: vvisitCount.length,
        nbFavorite: countFavorite,
      };
    }

    let propertyCount: any = null;
    if (user.isAdminAgency) {
      propertyCount = await this.proprieteRepository.findByOwner(user.id);
    } else {
      propertyCount = await this.proprieteRepository.findByAgency(user.agency);
    }

    const reservationCount = await this.reservationRepository.findByOwner(
      user.id,
    );
    const reservationCancelledCount =
      await this.reservationRepository.findByStatus(
        user.id,
        ReservationStatus.CANCELLED,
      );
    const visitCount = await this.visiteRepository.findByOwner(user.id);
    const visitCancelledCount = await this.visiteRepository.findByStatus(
      user.id,
      VisiteStatus.CANCELLED,
    );
    return {
      nbProperties: propertyCount.length,
      nbReservation: reservationCount.length,
      nbVisit: visitCount.length,
      nbCancelReservation: reservationCancelledCount.length,
      nbCancelVisit: visitCancelledCount.length,
    };
  }
}
