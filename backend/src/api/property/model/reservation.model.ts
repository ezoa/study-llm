import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { ReservationStatus } from "../object/reservation-status.object";
import { UserDto } from "src/api/user/dto/response/user.dto";
import { PropertyFeatureDto } from "../dto/response/property-feature.dto";
import { PropertyEntity } from "./property.model";

export type ReservationDocument = ReservationEntity & Document;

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
    collection: 'reservations'
  })
  export class ReservationEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;
  
    // Basic Information
    @Prop({ required: true })
    debut: Date;

    @Prop({ required: true })
    fin: Date;
  
    @Prop()
    description: string;

    @Prop()
    price: number;

    @Prop({ required: false })
    owner: string;


    @Prop({ type: Types.ObjectId, ref: 'PropertyEntity', required: true })
    property: PropertyEntity;
  
  
    @Prop({ required: true, enum: ReservationStatus })
    status: ReservationStatus;
    
   
    @Prop({ type: UserDto, required : true })
    userInfo: UserDto;
  
    
    @Prop({ type: Types.Array,  required : false })
    additionnal_service : PropertyFeatureDto[]
  
    // System Fields
    @Prop({ default: true })
    enable: boolean;
  
    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  
  }
  
  export const ReservationSchema = SchemaFactory.createForClass(ReservationEntity);
  