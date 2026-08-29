import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type PropertyFeatureDocument = PropertyFeatureEntity & Document;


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
    collection: 'properties_features'
  })
  export class PropertyFeatureEntity {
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


  export const PropertyFeatureSchema = SchemaFactory.createForClass(PropertyFeatureEntity);
  