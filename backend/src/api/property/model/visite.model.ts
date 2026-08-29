import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { VisiteStatus } from "../object/visite-status.object";
import { UserDto } from "src/api/user/dto/response/user.dto";
import { PropertyEntity } from "./property.model";

export type VisiteDocument = VisiteEntity & Document;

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
    collection: 'visites'
  })
  export class VisiteEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;
  
    // Basic Information
    @Prop({ required: true })
    wishDate: Date;

  
    @Prop()
    description: string;

    @Prop({ required: false })
    owner: string;

  
    @Prop({ type: Types.ObjectId, ref: 'PropertyEntity', required: true })
    property: PropertyEntity;
  
  
    @Prop({ required: true, enum: VisiteStatus })
    status: VisiteStatus;
    
   
    @Prop({ type: UserDto, required : true })
    userInfo: UserDto;
  
    // System Fields
    @Prop({ default: true })
    enable: boolean;
  
    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  
  }
  
  export const VisiteSchema = SchemaFactory.createForClass(VisiteEntity);
  