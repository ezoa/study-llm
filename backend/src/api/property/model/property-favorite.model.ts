import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type PropertyFavoriteDocument = PropertyFavoriteEntity & Document;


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
    collection: 'properties_favorites'
  })
  export class PropertyFavoriteEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: 'users', required: true })
    @Transform(({ value }) => value?.toString())
    user: Types.ObjectId;

    @Prop({ required: false })
    properties: string[];
  

    @Prop({ default: true })
    enable: boolean;


    @Prop()
    updatedAt: Date;
  }


  export const PropertyFavoriteSchema = SchemaFactory.createForClass(PropertyFavoriteEntity);
  