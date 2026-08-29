import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Types, Document } from 'mongoose';
import { AgencyEntity } from './agency.model';
import { AgentType } from '../object/user-type.enum';
import { UserAgencyStatus } from '../object/user-agency-status.enum';

export type AgentDocument = AgentEntity & Document;

@Schema({
    collection: "agents",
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
export class AgentEntity {
    @Transform(({ value }) => value.toString())
    _id: Types.ObjectId;

    // Essential fields copied from UserEntity
    @Prop({ required: true })
    firstName: string;

    @Prop({ required: true })
    lastName: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, unique: true })
    contact: string;

    @Prop({ required: true })
    password: string;

    @Prop({ required: false })
    otp?: string;

    @Prop({ default: true })
    enable: boolean;

    @Prop({ default: false })
    active: boolean;

    @Prop()
    lastConnexion?: Date;

    @Prop({ default: false })
    fromSocial: boolean;
    
    @Prop()
    refreshToken?: string;

    // Agent-specific fields
    @Prop({ type: Types.ObjectId, ref: 'AgencyEntity', required: false })
    agency?: AgencyEntity;

    @Prop({
        type: String,
        enum: UserAgencyStatus,
        required: false,
    })
    agencyStatus?: UserAgencyStatus;

    @Prop({
        type: String,
        enum: AgentType,
        required: true,
        default: AgentType.AGENT,
    })
    userType: AgentType;

    @Prop({ required: false })
    experience?: string;

    @Prop({ type: [String], default: [] })
    specializations: string[];

    @Prop()
    createdAt?: Date;

    @Prop()
    updatedAt?: Date;

}

export const AgentSchema = SchemaFactory.createForClass(AgentEntity); 