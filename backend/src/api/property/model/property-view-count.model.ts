import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type PropertyViewCountDocument = PropertyViewCountEntity & Document;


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
    collection: 'properties_views_count'
  })
  export class PropertyViewCountEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true })
    propertyId: string;

    @Prop({ required: false })
    userId: string;

    @Prop({ required : false })
    fingerprint : string;
  
    @Prop({ required : false })
    ip : string;

    @Prop({ default: true })
    enable: boolean;

    @Prop()
    expiry: Date;

    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const PropertyViewCountSchema = SchemaFactory.createForClass(PropertyViewCountEntity);
  