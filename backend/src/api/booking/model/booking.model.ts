import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BookingDocument = BookingEntity & Document;

export enum BookingType {
  RESERVATION = 'reservation',
  VISIT = 'visit'
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  REJECTED = 'rejected'
}

@Schema({
  timestamps: true,
  collection: 'bookings'
})
export class BookingEntity {
  @Prop({ type: String, enum: BookingType, required: true })
  type: BookingType;

  @Prop({ type: Types.ObjectId, ref: 'Visitor', required: true })
  visitor: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Publication', required: true })
  publication: Types.ObjectId;

  @Prop({ type: String, enum: BookingStatus, default: BookingStatus.PENDING })
  status: BookingStatus;

  @Prop({ type: Date, required: true })
  startDate: Date;

  @Prop({ type: Date, required: true })
  endDate: Date;

  @Prop({ type: Date })
  date: Date; // Pour les visites

  @Prop({ type: String })
  notes: string;

  @Prop({ type: String })
  agentNotes: string;

  @Prop({ type: Date })
  confirmedAt: Date;

  @Prop({ type: Date })
  cancelledAt: Date;

  @Prop({ type: Date })
  completedAt: Date;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const BookingSchema = SchemaFactory.createForClass(BookingEntity);

// Index pour améliorer les performances
BookingSchema.index({ visitor: 1, createdAt: -1 });
BookingSchema.index({ publication: 1, startDate: 1, endDate: 1 });
BookingSchema.index({ status: 1, type: 1 });
