import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Types } from 'mongoose';

export type PaymentDocument = PaymentEntity & Document;

export class ICustomer {
  id: number;
  phone_number: string;
  name: string;
  email: string;
  created_at: Date;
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
  collection: 'payments',
})
export class PaymentEntity {
  @Transform(({ obj }) => obj._id.toString())
  _id: Types.ObjectId;


  @Prop({ required: false })
  tx_ref: string;
  @Prop({ required: false })
  flw_ref: string;
  @Prop({ required: false })
  device_fingerprint: string;
  @Prop({ required: false })
  amount: number;
  @Prop({ required: false })
  charged_amount: number;
  @Prop({ required: false })
  app_fee: number;
  @Prop({ required: false })
  merchant_fee: number;
  @Prop({ required: false })
  processor_response: string;
  @Prop({ required: false })
  auth_model: string;
  @Prop({ required: false })
  currency: string;
  @Prop({ required: false })
  ip: string;
  @Prop({ required: false })
  narration: string;
  @Prop({ required: false })
  status: string;
  @Prop({ required: false })
  payment_type: string;
  @Prop({ required: false })
  fraud_status: string;
  @Prop({ required: false })
  charge_type: string;
  @Prop({ required: false })
  created_at: Date;
  @Prop({ required: false })
  account_id: number;
  
  @Prop({ required: false })
  network: string;
  @Prop({ required: false })
  service_id: string;
  @Prop({ required: false, type: ICustomer })
  customer: ICustomer;
}

export const PaymentSchema = SchemaFactory.createForClass(PaymentEntity);
