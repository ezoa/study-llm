import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type OfferDocument = OfferEntity & Document;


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
    collection: 'offers'
  })
  export class OfferEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true, trim: true })
    title: string;

    @Prop({ required: false })
    description: string;

    @Prop({ required: false })
    publicationNumber: number;
  

    @Prop({ required: false })
    durationValidityDays: number;

    @Prop({ required: true })
    price: number;
  

    @Prop({ default: false })
    hideAnnounceOnPlanTermination: boolean;

    @Prop()
    cooldownPeriodInDays: number;
    
    @Prop({ default: false })
    system: boolean;


    @Prop({ default: true })
    enable: boolean;

    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const OfferSchema = SchemaFactory.createForClass(OfferEntity);
  