import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type PropertyTypeDocument = PropertyTypeEntity & Document;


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
    collection: 'properties_types'
  })
  export class PropertyTypeEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true, trim: true })
    title: string;

    @Prop({ required: false })
    description: string;


    @Prop({ required : false })
    forrent: boolean;

    @Prop({ required : false })
    isresidence: boolean;

    @Prop({ required : false })
    displaySurfaceOnMiniature: boolean;

    @Prop({ required: false })
    icon: string;

    @Prop({ default: true })
    enable: boolean;

    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const PropertyTypeSchema = SchemaFactory.createForClass(PropertyTypeEntity);
  