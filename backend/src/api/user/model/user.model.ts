import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Types } from 'mongoose';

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
  
    @Prop({ required: false })
    email?: string;
  
    @Prop({ required: false })
    contact: string;
  
    @Prop({ required: false })
    password: string;

    @Prop({ required: false })
    otp?: string;

    @Prop({ default: true })
    enable: boolean;


    @Prop({ default: false })
    fromSocial: boolean;

    @Prop({ default: false })
    active: boolean;
  
    @Prop()
    lastConnexion?: Date;
  
    @Prop()
    refreshToken?: string;
}

export const UserSchema = SchemaFactory.createForClass(UserEntity);