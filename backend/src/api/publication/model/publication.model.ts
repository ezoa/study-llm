import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { PropertySnapshotObject } from "../object/property-snapshot.object";
import { ProjectSnapshotObject } from "../object/project-snapshot.object";
import { AgentObject } from "../object/agent.object";
import { AgencyObject } from "../object/agency.object";

export type PublicationDocument = PublicationEntity & Document;

// Enum pour le type de publication
export enum PublicationType {
    MAISON_VENTE = 'maison en vente',
    MAISON_LOCATION = 'maison en location',
    PROJET_IMMOBILIER = 'projet immobilier',
    RESIDENCE = 'residence'
}

// Enum pour le mode de facturation
export enum BillingMode {
    JOUR = 'jour',
    MOIS = 'mois',
    ANNEE = 'annee',
    NONE = 'none'
}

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
    collection: 'publications'
})
export class PublicationEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    // Snapshot de propriété (optionnel - soit property soit projet)
    @Prop({ type: Object, required: false })
    property?: PropertySnapshotObject;

    // Snapshot de projet immobilier (optionnel - soit property soit projet)
    @Prop({ type: Object, required: false })
    projetImmobilier?: ProjectSnapshotObject;

    // Agent (obligatoire)
    @Prop({ type: Object, required: true })
    agent: AgentObject;

    // Agency (optionnel)
    @Prop({ type: Object, required: false })
    agency?: AgencyObject;

    // Prix et mode de facturation
    @Prop({ required: true, min: 0 })
    prix: number;

    @Prop({ 
        required: true, 
        enum: Object.values(BillingMode),
        default: BillingMode.MOIS 
    })
    modeFacturation: BillingMode;

    // Type de publication (Enum)
    @Prop({ 
        required: true, 
        enum: Object.values(PublicationType) 
    })
    type: PublicationType;

    // Enable
    @Prop({ default: true })
    enable: boolean;

    // Métadonnées de publication (non dans le schéma YAML mais utiles)
    @Prop({ default: 0 })
    nombreVues: number;

    @Prop({ default: 0 })
    nombreFavoris: number;

    @Prop({ default: 0 })
    nombreContacts: number;

    // Featured/priority pour la visibilité
    @Prop({ default: false })
    featured: boolean;

    @Prop({ default: 0 })
    priority: number;

    // Tags pour la recherche
    @Prop({ type: [String], default: [] })
    tags: string[];

    @Prop()
    createdAt: Date;

    @Prop()
    updatedAt: Date;
}

export const PublicationSchema = SchemaFactory.createForClass(PublicationEntity);

// Index pour optimiser les requêtes
PublicationSchema.index({ type: 1, enable: 1 });
PublicationSchema.index({ 'agent.id': 1 });
PublicationSchema.index({ 'agency.id': 1 });
PublicationSchema.index({ prix: 1 });
PublicationSchema.index({ featured: -1, priority: -1, createdAt: -1 });
PublicationSchema.index({ tags: 1 });
