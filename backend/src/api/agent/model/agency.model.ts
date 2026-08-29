import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Document, Types } from 'mongoose';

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

    @Prop({ required: true, trim: true })
    nom: string;

    @Prop({ required: true })
    description: string;

    // Date de création (optionnel - différent de createdAt automatique)
    @Prop({ required: false })
    date_creation?: Date;

    // Logo en base64 (optionnel)
    @Prop({ required: false })
    logo?: string;

    // Adresse (optionnel)
    @Prop({ required: false, trim: true })
    adresse?: string;

    // Bannière en base64 (optionnel)
    @Prop({ required: false })
    banniere?: string;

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

    @Prop({ default: true })
    enable: boolean;

    @Prop()
    createdAt: Date;

    @Prop()
    updatedAt: Date;
}

export const AgencySchema = SchemaFactory.createForClass(AgencyEntity);