import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { ProjectItemEntity } from "./project-item.model";

export type ProjectDocument = ProjectEntity & Document;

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
    collection: 'projects'
})
export class ProjectEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true, trim: true })
    nom: string;

    @Prop({ required: true })
    description: string;

    @Prop({ default: true })
    enable: boolean;

    // Photos du projet principal
    @Prop({ type: [String], default: [] })
    photos: string[];

    // Items du projet (référence vers ProjectItemEntity)
    @Prop({ type: [{ type: Types.ObjectId, ref: 'ProjectItemEntity' }], default: [] })
    items: ProjectItemEntity[];

    @Prop()
    createdAt: Date;

    @Prop()
    updatedAt: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(ProjectEntity);
