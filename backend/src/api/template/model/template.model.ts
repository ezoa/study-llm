import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Document, Types } from 'mongoose';

export type TemplateDocument = TemplateEntity & Document;

export enum TemplateType {
  // Emails de bienvenue et onboarding
  WELCOME_EMAIL = 'welcome_email',
  ACCOUNT_VERIFICATION = 'account_verification',
  PASSWORD_RESET = 'password_reset',
  
  // Emails de réservation et visite
  RESERVATION_CONFIRMATION = 'reservation_confirmation',
  RESERVATION_CANCELLATION = 'reservation_cancellation',
  RESERVATION_REMINDER = 'reservation_reminder',
  VISIT_CONFIRMATION = 'visit_confirmation',
  VISIT_CANCELLATION = 'visit_cancellation',
  VISIT_REMINDER = 'visit_reminder',
  
  // Emails de publication
  NEW_PROPERTY_ALERT = 'new_property_alert',
  PROPERTY_UPDATE = 'property_update',
  PROPERTY_SOLD = 'property_sold',
  
  // Emails de contact et support
  CONTACT_REQUEST = 'contact_request',
  CONTACT_CONFIRMATION = 'contact_confirmation',
  SUPPORT_REQUEST = 'support_request',
  
  // Emails de promotion et marketing
  PROMOTIONAL_OFFER = 'promotional_offer',
  NEWSLETTER = 'newsletter',
  SPECIAL_OFFER = 'special_offer',
  
  // Emails de système
  SYSTEM_NOTIFICATION = 'system_notification',
  MAINTENANCE_ALERT = 'maintenance_alert',
  SECURITY_ALERT = 'security_alert',
  
  // SMS
  SMS_REMINDER = 'sms_reminder',
  SMS_CONFIRMATION = 'sms_confirmation',
  SMS_ALERT = 'sms_alert',
  
  // Notifications push
  PUSH_NOTIFICATION = 'push_notification',
  PUSH_ALERT = 'push_alert',
  
  // Types génériques (pour compatibilité)
  EMAIL = 'email',
  SMS = 'sms',
  NOTIFICATION = 'notification'
}

export enum TemplateStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DRAFT = 'draft'
}

@Schema({
  timestamps: true,
  collection: 'templates'
})
export class TemplateEntity {
  @Transform(({ obj }) => obj._id.toString())
  _id: Types.ObjectId;

  @Prop({ type: String, required: true, unique: true })
  name: string;

  @Prop({ type: String, required: true })
  subject: string; // Sujet pour les emails

  @Prop({ type: String, required: true })
  title: string; // Titre du template

  @Prop({ type: String })
  description: string;

  @Prop({ type: String, enum: TemplateType, required: true })
  type: TemplateType;

  @Prop({ type: String, enum: TemplateStatus, default: TemplateStatus.DRAFT })
  status: TemplateStatus;

  @Prop({ type: String, required: true })
  htmlContent: string; // Contenu HTML du template

  @Prop({ type: String })
  textContent: string; // Version texte du template (optionnel)

  @Prop({ type: [String], default: [] })
  variables: string[]; // Variables disponibles dans le template (ex: {{userName}}, {{bookingDate}})

  @Prop({ type: [String], default: [] })
  categories: string[]; // Catégories pour organiser les templates

  @Prop({ type: String })
  language: string; // Langue du template (fr, en, etc.)

  @Prop({ type: String })
  version: string; // Version du template

  @Prop({ type: Boolean, default: false })
  isDefault: boolean; // Si c'est le template par défaut pour ce type

  @Prop({ type: String })
  createdBy: string; // ID de l'utilisateur qui a créé le template

  @Prop({ type: String })
  updatedBy: string; // ID de l'utilisateur qui a mis à jour le template

  @Prop({ type: Date })
  publishedAt: Date; // Date de publication

  @Prop({ type: Date })
  archivedAt: Date; // Date d'archivage

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const TemplateSchema = SchemaFactory.createForClass(TemplateEntity);

// Index pour améliorer les performances
TemplateSchema.index({ name: 1 }, { unique: true });
TemplateSchema.index({ type: 1, status: 1 });
TemplateSchema.index({ categories: 1 });
TemplateSchema.index({ language: 1 });
TemplateSchema.index({ isDefault: 1 });
TemplateSchema.index({ createdAt: -1 });
