import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FavoriteDocument = FavoriteEntity & Document;

@Schema({
  timestamps: true,
  collection: 'favorites'
})
export class FavoriteEntity {
  @Prop({ type: Types.ObjectId, ref: 'Visitor', required: true })
  user: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Publication', required: true })
  publication: Types.ObjectId;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const FavoriteSchema = SchemaFactory.createForClass(FavoriteEntity);

// Index composé pour éviter les doublons
FavoriteSchema.index({ user: 1, publication: 1 }, { unique: true });
