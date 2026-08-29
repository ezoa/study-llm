import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type PromoCodeDocument = PromoCodeEntity & Document;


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
    collection: 'promocode'
  })
  export class PromoCodeEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true, trim: true })
    code: string;

    @Prop({ required: false })
    description: string;
  

    @Prop({ default: true })
    enable: boolean;

    @Prop({ required: true })
    validity: Date;

    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const PromoCodeSchema = SchemaFactory.createForClass(PromoCodeEntity);
  