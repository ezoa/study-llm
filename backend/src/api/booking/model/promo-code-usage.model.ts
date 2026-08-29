import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PromoCodeUsageDocument = PromoCodeUsageEntity & Document;

@Schema({
  timestamps: true,
  collection: 'promo_code_usages'
})
export class PromoCodeUsageEntity {
  @Prop({ type: Types.ObjectId, ref: 'PromoCode', required: true })
  promoCode: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Booking', required: true })
  booking: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Visitor', required: true })
  visitor: Types.ObjectId;

  @Prop({ type: Number, required: true })
  originalAmount: number; // Montant original de la réservation

  @Prop({ type: Number, required: true })
  discountAmount: number; // Montant de la réduction appliquée

  @Prop({ type: Number, required: true })
  finalAmount: number; // Montant final après réduction

  @Prop({ type: String })
  promoCodeName: string; // Snapshot du nom du code promo

  @Prop({ type: String })
  promoCodeType: string; // Snapshot du type du code promo

  @Prop({ type: Number })
  promoCodeValue: number; // Snapshot de la valeur du code promo

  @Prop({ type: String })
  visitorName: string; // Snapshot du nom du visiteur

  @Prop({ type: String })
  visitorEmail: string; // Snapshot de l'email du visiteur

  @Prop({ type: Date })
  usedAt: Date;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const PromoCodeUsageSchema = SchemaFactory.createForClass(PromoCodeUsageEntity);

// Index pour améliorer les performances
PromoCodeUsageSchema.index({ promoCode: 1, visitor: 1 });
PromoCodeUsageSchema.index({ booking: 1 });
PromoCodeUsageSchema.index({ visitor: 1, createdAt: -1 });
PromoCodeUsageSchema.index({ usedAt: 1 });
