import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from "mongoose";

export type VisiteurDocument = VisiteurEntity & Document;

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
  collection: 'visiteurs'
})
export class VisiteurEntity {
  @Transform(({ obj }) => obj._id.toString())
  _id: Types.ObjectId;

  @Prop({ required: true, trim: true })
  nom: string;

  @Prop({ required: true, trim: true })
  prenoms: string;

  @Prop({ 
    required: true, 
    unique: true, 
    lowercase: true, 
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  })
  email: string;

  @Prop({ required: true, trim: true })
  phone: string;

  @Prop({ required: false })
  password?: string;

  @Prop({ default: true })
  enable: boolean;

  @Prop({ default: false })
  fromSocial: boolean;

  @Prop()
  googleId: string;

  @Prop()
  picture: string;

  @Prop()
  lastConnexion: Date;

  @Prop()
  refreshToken: string;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}

export const VisiteurSchema = SchemaFactory.createForClass(VisiteurEntity);
