import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Document, Types } from 'mongoose';
import { AgencyEntity } from './agency.model';

export type AgencyProjectDocument = AgencyProjectEntity & Document;

@Schema({
    collection: "agency_projects",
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
export class AgencyProjectEntity {

    @Transform(({ value }) => value.toString())
    _id: Types.ObjectId;

    @Prop({ required: true })
    title: string;

    @Prop({ required: false })
    description?: string;

    @Prop({ type: Types.ObjectId, ref: 'AgencyEntity', required: false })
    agency: AgencyEntity;


    @Prop({ default: true })
    enable: boolean;

    @Prop({ type: [String], default: [] })
    images: string[];

    @Prop({ type: [String], default: [] })
    thumbnails: string[];
  

    @Prop()
    createdAt?: Date;

    @Prop()
    updatedAt?: Date;
}

export const AgencyProjectSchema = SchemaFactory.createForClass(AgencyProjectEntity);

