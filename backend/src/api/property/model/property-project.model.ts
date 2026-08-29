import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform, Type } from "class-transformer";
import { Document, Types } from "mongoose";

export type PropertyProjectDocument = PropertyProjectEntity & Document;

export class ProjectPropertyType {
  @Prop({ required: true, trim: true })
  type: string; // e.g. "Appartement", "Villa", etc.

  @Prop({ required: true, min: 0 })
  bedrooms: number;

  @Prop({ required: true, min: 0 })
  bathrooms: number;
}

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
  collection: 'property_projects'
})
export class PropertyProjectEntity {
  @Transform(({ obj }) => obj._id.toString())
  _id: Types.ObjectId;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: false })
  description: string;

  @Prop({ type: Object, required: true })
  address: any;

  @Prop({ type: [ProjectPropertyType], required: true, default: [] })
  propertyTypes: ProjectPropertyType[];

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ default: true })
  enable: boolean;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}

export const PropertyProjectSchema = SchemaFactory.createForClass(PropertyProjectEntity); 