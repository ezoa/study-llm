import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PromoCodeDocument = PromoCodeEntity & Document;

export enum PromoCodeType {
  PERCENTAGE = 'percentage',
  FIXED_AMOUNT = 'fixed_amount',
  FREE_VISIT = 'free_visit'
}

export enum PromoCodeStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired'
}

@Schema({
  timestamps: true,
  collection: 'promo_codes'
})
export class PromoCodeEntity {
  @Prop({ type: String, required: true, unique: true, uppercase: true })
  code: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: String, enum: PromoCodeType, required: true })
  type: PromoCodeType;

  @Prop({ type: Number, required: true })
  value: number; // Pourcentage (0-100) ou montant fixe

  @Prop({ type: Number, required: true, default: 1 })
  maxUses: number; // Nombre maximum d'utilisations

  @Prop({ type: Number, default: 0 })
  currentUses: number; // Nombre d'utilisations actuelles

  @Prop({ type: Date, required: true })
  validFrom: Date;

  @Prop({ type: Date, required: true })
  validUntil: Date;

  @Prop({ type: String, enum: PromoCodeStatus, default: PromoCodeStatus.ACTIVE })
  status: PromoCodeStatus;

  @Prop({ type: [Types.ObjectId], ref: 'Publication' })
  applicablePublications: Types.ObjectId[]; // Publications éligibles (vide = toutes)

  @Prop({ type: [Types.ObjectId], ref: 'Visitor' })
  applicableVisitors: Types.ObjectId[]; // Visiteurs éligibles (vide = tous)

  @Prop({ type: Number })
  minimumBookingValue: number; // Valeur minimum de réservation pour appliquer le code

  @Prop({ type: Number })
  maximumDiscount: number; // Montant maximum de réduction

  @Prop({ type: Boolean, default: false })
  isFirstTimeOnly: boolean; // Réservé aux nouveaux visiteurs

  @Prop({ type: String })
  createdBy: string; // ID de l'agent/administrateur qui a créé le code

  @Prop({ type: Date })
  activatedAt: Date;

  @Prop({ type: Date })
  deactivatedAt: Date;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const PromoCodeSchema = SchemaFactory.createForClass(PromoCodeEntity);

// Index pour améliorer les performances
PromoCodeSchema.index({ code: 1 }, { unique: true });
PromoCodeSchema.index({ status: 1, validFrom: 1, validUntil: 1 });
PromoCodeSchema.index({ applicablePublications: 1 });
PromoCodeSchema.index({ applicableVisitors: 1 });
PromoCodeSchema.index({ validUntil: 1 }, { expireAfterSeconds: 0 }); // TTL pour expiration automatique
