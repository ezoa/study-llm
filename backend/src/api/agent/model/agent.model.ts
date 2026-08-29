import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Types, Document } from 'mongoose';
import { AgencyEntity } from './agency.model';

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

    @Prop({ required: true, trim: true })
    nom: string;

    @Prop({ required: true, trim: true })
    prenom: string;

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

    // Référence vers l'agence (optionnel)
    @Prop({ type: Types.ObjectId, ref: 'AgencyEntity', required: false })
    agency?: AgencyEntity;

    @Prop({ default: true })
    enable: boolean;

      @Prop({ default: false })
  is_admin: boolean;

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

export const AgentSchema = SchemaFactory.createForClass(AgentEntity);