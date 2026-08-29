import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PaymentDocument, PaymentEntity } from "../model/payment.model";
import { InitiateResponse } from "src/common/payment/dto/initiate.response";


@Injectable()
export class PaymentRepository {
  constructor(
    @InjectModel(PaymentEntity.name) private readonly paymentModel: Model<PaymentDocument>,
  ) { }

  async create(network:string, serviceName: string,serviceId: string, createPaymentDto: InitiateResponse): Promise<PaymentDocument> {
    const createdPayment = new this.paymentModel({
      ...createPaymentDto,
      serviceName,
      network,
      service_id: serviceId
    });
    return await createdPayment.save();
  }

  async findAll(): Promise<PaymentDocument[]> {
    return this.paymentModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PaymentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.paymentModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByReference(tx_ref: string): Promise<PaymentDocument> {
    return this.paymentModel.findOne({ tx_ref }).exec();
  }

  async update(id: string, updatePaymentDto: InitiateResponse): Promise<PaymentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.paymentModel
      .findByIdAndUpdate(new Types.ObjectId(id), updatePaymentDto, { new: true })
      .exec();
  }

  async updateEntity(id: string, updatePayment: PaymentEntity): Promise<PaymentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.paymentModel
      .findByIdAndUpdate(new Types.ObjectId(id), updatePayment, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.paymentModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}