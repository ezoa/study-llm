import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Document, Types } from 'mongoose';
import { AgentEntity } from './agent.model';
import { AgencyEntity } from './agency.model';

export enum JoinRequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export type JoinRequestDocument = JoinRequestEntity & Document;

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
  collection: 'join_requests'
})
export class JoinRequestEntity {
  @Transform(({ value }) => value.toString())
  _id: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'AgentEntity', required: true })
  agent: AgentEntity;

  @Prop({ type: Types.ObjectId, ref: 'AgencyEntity', required: true })
  agency: AgencyEntity;

  @Prop({ 
    type: String, 
    enum: Object.values(JoinRequestStatus), 
    default: JoinRequestStatus.PENDING 
  })
  status: JoinRequestStatus;

  @Prop({ required: false, trim: true })
  message?: string; // Message de l'agent lors de la demande

  @Prop({ required: false, trim: true })
  response_message?: string; // Message de réponse de l'agence

  @Prop({ type: Types.ObjectId, ref: 'AgentEntity', required: false })
  processed_by?: AgentEntity; // Agent admin qui a traité la demande

  @Prop({ required: false })
  processed_at?: Date; // Date de traitement de la demande

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}

export const JoinRequestSchema = SchemaFactory.createForClass(JoinRequestEntity);
