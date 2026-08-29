import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type PropertyAmnetyDocument = PropertyAmnetyEntity & Document;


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
    collection: 'properties_amneties'
  })
  export class PropertyAmnetyEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true, trim: true })
    title: string;

    @Prop({ required: false })
    description: string;
  

    @Prop({ default: true })
    enable: boolean;

    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const PropertyAmnetySchema = SchemaFactory.createForClass(PropertyAmnetyEntity);
  