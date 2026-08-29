import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";
import { UserDto } from "src/api/user/dto/response/user.dto";
import { OfferEntity } from "./offer.model";
import { SubscriptionStatus } from "../object/subscription-status.object";



export type SubscriptionDocument = SubscriptionEntity & Document;


@Schema({
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
            delete ret.__v;
            return ret;
        },
    },
    collection: 'subscriptions'
  })
  export class SubscriptionEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;


    @Prop({ type: Types.ObjectId, ref: 'OfferEntity', required: true })
    offer: OfferEntity;

    @Prop({ required: false })
    publicationNumberCounter: number;

    @Prop({ required: false })
    durationDaysCounter: number;

    @Prop({ required: true, enum: SubscriptionStatus })
    status: SubscriptionStatus;
    
    @Prop({ type: UserDto, required : true })
    userInfo: UserDto;

    @Prop({ default: true })
    enable: boolean;

    @Prop()
    createdAt: Date;
  
    @Prop({required: false})
    expiryDate: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const SubscriptionSchema = SchemaFactory.createForClass(SubscriptionEntity);
  