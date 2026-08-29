import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Document, Types } from 'mongoose';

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
export class UserEntity {

    @Transform(({ value }) => value.toString())
    _id: Types.ObjectId;

    @Prop({ required: true })
    firstName: string;

    @Prop({ required: true })
    lastName: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop()
    contact?: string;

    @Prop({ required: true })
    password: string;

    @Prop({ default: true })
    enable: boolean;

    @Prop({ nullable: true })
    lastConnexion?: Date;

    @Prop({ nullable: true })
    refreshToken?: string;

    @Prop()
    createdAt?: Date;

    @Prop()
    updatedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(UserEntity);

