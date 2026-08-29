import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { PropertyTypeEntity } from "./property-type.model";
import { PropertyAmnetyEntity } from "./property-amnety.model";
import { AgentObject } from "../object/agent.object";
import { AgencyObject } from "../object/agency.object";
import { ZoneDto } from "../object/zone.object";

export type PropertyDocument = PropertyEntity & Document;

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
    collection: 'proprietes'
  })
  export class PropertyEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;
  
    // Informations de base
    @Prop({ required: true, trim: true })
    nom: string;
  
    @Prop({ required: true })
    description: string;

    @Prop({ type: Types.ObjectId, ref: 'PropertyTypeEntity', required: true })
    typePropriete: PropertyTypeEntity;
  
    @Prop({ default: true })
    enable: boolean;
  
    // Caractéristiques selon db.yaml
    @Prop({ required: false, min: 0 })
    nombreChambres?: number;
  
    @Prop({ required: false, min: 0 })
    nombreSallesBain?: number;
  
    @Prop({ required: false, min: 0 })
    nombreSallesDouche?: number;
  
    @Prop({ required: false, min: 0 })
    nombreParking?: number;
  
    @Prop({ type: Boolean, default: false })
    contientPiscine: boolean;
  
    @Prop({ type: Boolean, default: false })
    contientJacuzzi: boolean;
  
    @Prop({ required: false, min: 0 })
    surfaceHabitable?: number;
  
    @Prop({ required: false, min: 0 })
    surfaceTotale?: number;
  
    @Prop({ required: false })
    anneeConstruction?: number;
  
    @Prop({ required: false, min: 0 })
    nombreNiveaux?: number;
  
    // Commodités (référence vers PropertyAmnetyEntity)
    @Prop({ type: [{ type: Types.ObjectId, ref: 'PropertyAmnetyEntity' }], default: [] })
    commodites: PropertyAmnetyEntity[];
  
    // Photos
    @Prop({ type: [String], default: [] })
    photos: string[];

    @Prop({ type: [String], default: [] })
    thumbnails: string[];
  
    // Localisation (Objet Zone - Obligatoire)
    @Prop({ type: ZoneDto, required: true })
    localisation: ZoneDto;
  
    // Statistiques optionnelles
    @Prop({ min: 0, default: 0 })
    nombreVues?: number;
  
    @Prop({ min: 0, default: 0 })
    nombreFavoris?: number;
  
    @Prop({ min: 0, default: 0 })
    nombreMessages?: number;
  
    @Prop({ min: 0, default: 0 })
    nombreReservations?: number;
  
    @Prop({ min: 0, default: 0 })
    nombreVisites?: number;
  
    // Références propriétaire/agent
    @Prop({ type: Types.ObjectId, ref: 'AgentEntity', required: false })
    agent?: Types.ObjectId;
  
    @Prop({ type: Types.ObjectId, ref: 'AgencyEntity', required: false })
    agency?: Types.ObjectId;
   
    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  
  }
  
  export const PropertySchema = SchemaFactory.createForClass(PropertyEntity);
  