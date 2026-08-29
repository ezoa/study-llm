import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { ReservationDocument, ReservationEntity } from "../model/reservation.model";
import { CreateReservationDto } from "../dto/request/create-reservation.dto";
import { ReservationStatus } from "../object/reservation-status.object";

@Injectable()
export class ReservationRepository {
  constructor(
    @InjectModel(ReservationEntity.name) private readonly reservationModel: Model<ReservationDocument>,
  ) { }


  async create(createReservationDto: CreateReservationDto): Promise<ReservationDocument> {
    const createdReservation = new this.reservationModel(createReservationDto);
    return await createdReservation.save();
  }

  async findAll(): Promise<ReservationDocument[]> {
    return this.reservationModel.find({ enable: true })
    .exec();
  }

  async searchAll(query: any, sort?: any): Promise<ReservationDocument[]> {
    const { page, limit, ...rest } = query;
    return this.reservationModel.find(rest)
    .sort(sort)
    .populate('property')
    .skip((page - 1) * limit)
    .limit(limit)
    .exec();
  }

  
  async count(query?: any) {
    const { page, limit, ...rest } = query;
    return this.reservationModel.countDocuments(rest);
  }

  async findByStatus(ownerId: string, status : ReservationStatus): Promise<ReservationDocument[]> {
    return this.reservationModel.find({owner : ownerId , enable: true , status : status})
    .exec();
  }



  async findOne(id: string): Promise<ReservationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.reservationModel.findById(new Types.ObjectId(id))
    .exec();
  }


  async hasIntervalOverlap(debut : Date, fin : Date, propertyId : string): Promise<boolean> {
    const conflictingItems = await this.reservationModel.find({
      property: propertyId,
      $or: [
        { debut: { $lt: fin }, fin: { $gt: debut } },
        { debut: { $gte: debut }, fin: { $lte: fin } }
      ]
    })
    .exec();
    return conflictingItems.length > 0;

  }

  async findByProperty(property: string): Promise<ReservationDocument[]> {
    return this.reservationModel.find({ property :   property , enable: true })
    .exec();
  }

  
  async findByVisitor(visitorId: string): Promise<ReservationDocument[]> {
    return this.reservationModel.find({ "userInfo.id" :  visitorId , enable: true })
    .populate('property')
    .exec();
  }


  
  async findByOwner(ownerId: string): Promise<ReservationDocument[]> {
    return this.reservationModel.find({ owner : ownerId , enable: true })
    .populate('property')
    .exec();
  }

  async update(id: string, updateReservationDto: CreateReservationDto): Promise<ReservationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.reservationModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateReservationDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllReservation: ReservationEntity): Promise<ReservationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.reservationModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllReservation, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.reservationModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
