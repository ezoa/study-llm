import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { PropertyTypeEntity } from "./property-type.model";

export type ProjectItemDocument = ProjectItemEntity & Document;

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
    collection: 'project_items'
})
export class ProjectItemEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true, min: 0 })
    prix: number;

    // Photos/plans des items
    @Prop({ type: [String], default: [] })
    photos: string[];

    @Prop({ type: [String], default: [] })
    plans: string[];

    // Référence vers le type de propriété
    @Prop({ type: Types.ObjectId, ref: 'PropertyTypeEntity', required: true })
    typePropriete: PropertyTypeEntity;

    // Caractéristiques selon db.yaml (reprises du property.model.ts)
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

    @Prop({ default: true })
    enable: boolean;

    @Prop()
    createdAt: Date;

    @Prop()
    updatedAt: Date;
}

export const ProjectItemSchema = SchemaFactory.createForClass(ProjectItemEntity);
