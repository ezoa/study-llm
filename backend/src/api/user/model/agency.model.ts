import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Document, Types } from 'mongoose';

export enum AgencyType {
    AGENCY = 'AGENCY',
    PROMOTION = 'PROMOTION',
    EXISTING = 'EXISTING'
}

export type AgencyDocument = AgencyEntity & Document;

@Schema({
    collection: "agencies",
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
export class AgencyEntity {

    @Transform(({ value }) => value.toString())
    _id: Types.ObjectId;

    @Prop({ required: true })
    title: string;

    @Prop({ required: false })
    description?: string;

    @Prop({ required: false })
    email?: string;

    @Prop()
    contact?: string;

    @Prop({ required: false })
    address?: string;
   
    @Prop({ default: false })
    isActive: boolean;

    @Prop({ default: true })
    enable: boolean;

    @Prop({ nullable: true })
    establismentDate?: number;

    // Agency type and information
    @Prop({
        type: String,
        enum: AgencyType,
        required: false,
    })
    agencyType?: AgencyType;

    @Prop({ required: false })
    promotionCompany?: string;

    @Prop()
    createdAt?: Date;

    @Prop()
    updatedAt?: Date;
}

export const AgencySchema = SchemaFactory.createForClass(AgencyEntity);

