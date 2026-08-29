import { AgencyEntity } from './agency.model';
import { UserType } from '../object/user-type.enum';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Types } from 'mongoose';
import { UserAgencyStatus } from '../object/user-agency-status.enum';


export type UserDocument = UserEntity & Document;


@Schema({
    collection: "users",
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
            delete ret.__v;
            return ret;
        },
    },
})
export class UserEntity  {

    @Transform(({ value }) => value.toString())
    _id: Types.ObjectId;


    @Prop({ required: true })
    firstName: string;
  
    @Prop({ required: true })
    lastName: string;
  
    @Prop()
    email?: string;
  
    @Prop({ required: true, unique: true })
    contact: string;
  
    @Prop({ required: true })
    password: string;

    @Prop({ required: false })
    otp?: string;
  
    @Prop({
      type: String,
      enum: UserType,
      default: UserType.USER
    })
    userType: UserType;


    @Prop({ type: Types.ObjectId, ref: 'AgencyEntity', required: false })
    agency: AgencyEntity;
  
    @Prop({ default: false })
    adminAgency: boolean;
  
    @Prop({
        type: String,
        enum: UserAgencyStatus,
        required: false
      })
    agencyStatus: UserAgencyStatus;
  
    @Prop({ default: true })
    enable: boolean;

    @Prop({ default: false })
    active: boolean;
  
    @Prop()
    lastConnexion?: Date;
  
    @Prop()
    refreshToken?: string;
  }
  
  export const UserSchema = SchemaFactory.createForClass(UserEntity);