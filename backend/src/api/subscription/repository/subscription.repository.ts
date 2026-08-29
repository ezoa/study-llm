import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { SubscriptionDocument, SubscriptionEntity } from "../model/subscription.model";
import { SubscriptionDto } from "../dto/response/subscription.dto";

@Injectable()
export class SubscriptionRepository {
  constructor(
    @InjectModel(SubscriptionEntity.name) private readonly subscriptionModel: Model<SubscriptionDocument>,
  ) { }


  async create(createSubscriptionDto: SubscriptionDto): Promise<SubscriptionDocument> {
    delete createSubscriptionDto.id
    const createdSubscription = new this.subscriptionModel(createSubscriptionDto);
    return await createdSubscription.save();
  }

  async findAll(): Promise<SubscriptionDocument[]> {
    return this.subscriptionModel.find({ enable: true })
    .exec();
  }


  
  async findCompareByExpiryDate(date: Date): Promise<SubscriptionDocument[]> {
    return this.subscriptionModel.find({
      enable: true, // Only enabled subscriptions
      expiryDate: { $lt: date }, // Expiry date before the provided date
    })
    .exec();
  }

  async findOne(id: string): Promise<SubscriptionDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.subscriptionModel.findById(new Types.ObjectId(id))
    .exec();
  }


  async findForUser(userId: string): Promise<SubscriptionDocument> {
    return this.subscriptionModel.findOne({"userInfo.id": userId, enable: true })
    .exec();
  }
 

  async update(id: string, updateAllSubscription: SubscriptionDto): Promise<SubscriptionDocument> {
    delete updateAllSubscription.id
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.subscriptionModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllSubscription, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.subscriptionModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
