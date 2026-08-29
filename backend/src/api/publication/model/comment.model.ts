import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CommentDocument = CommentEntity & Document;

export enum CommentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

@Schema({
  timestamps: true,
  collection: 'comments'
})
export class CommentEntity {
  @Prop({ type: String, required: true, maxlength: 1000 })
  text: string;

  @Prop({ type: Number, min: 1, max: 5, required: true })
  rating: number;

  @Prop({ type: String, enum: CommentStatus, default: CommentStatus.PENDING })
  status: CommentStatus;

  @Prop({ type: Types.ObjectId, ref: 'Visitor', required: true })
  visitor: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Publication', required: true })
  publication: Types.ObjectId;

  @Prop({ type: String })
  visitorName: string; // Snapshot du nom du visiteur

  @Prop({ type: String })
  visitorEmail: string; // Snapshot de l'email du visiteur

  @Prop({ type: String })
  agentNotes: string; // Notes de l'agent pour modération

  @Prop({ type: Date })
  approvedAt: Date;

  @Prop({ type: Date })
  rejectedAt: Date;

  @Prop({ type: String })
  rejectionReason: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const CommentSchema = SchemaFactory.createForClass(CommentEntity);

// Index pour améliorer les performances
CommentSchema.index({ publication: 1, status: 1, createdAt: -1 });
CommentSchema.index({ visitor: 1, createdAt: -1 });
CommentSchema.index({ status: 1, createdAt: -1 });

// Index composé pour éviter les doublons (un visiteur ne peut commenter qu'une fois par publication)
CommentSchema.index({ visitor: 1, publication: 1 }, { unique: true });

