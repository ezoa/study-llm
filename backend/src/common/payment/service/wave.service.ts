import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';

import * as crypto from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PaymentResponse } from '../dto/payment.response';
import { PaymentRequest } from '../dto/payment.request';

@Injectable()
export class PaymentWaveService {
  private readonly logger = new Logger(PaymentWaveService.name);
  private readonly currentNetwork: string = 'Wave';

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  generateIntent() {

    return `barac_intent_${crypto.randomBytes(16).toString('hex')}`;
  }

  async initiatePayment(msisdn: string, amount: number, tx_ref: string) {
    this.logger.log("imnitiate payment for :: ", msisdn)
    const request: PaymentRequest = {
      amount,
      country: 'CI',
      currency: 'XOF',
      email: 'jnadiko7@gmail.com',
      tx_ref,
      phone_number: msisdn,
      network: this.currentNetwork,
      redirect_url: 'http://localhost:8080',
      meta: {
        account_id: '',
      },
    };

    this.logger.log("payment object :: ", request, this.configService.get('FLUTTERWAVE_API'))
    try {
      const result =  await this.httpService.axiosRef.post<PaymentResponse>(
        this.configService.get('FLUTTERWAVE_API'),
        request,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: this.configService.get('FLUTTERWAVE_SECRET'),
          },
        },
      );
         // operation succes
        this.logger.log("Operation for id : "+tx_ref +" returned response : ", JSON.stringify(result, null, 2))
        if (result && result.data) {
          this.logger.log("operation success !! payment with id : "+tx_ref +" created successfully", JSON.stringify(result, null, 2))
          return result.data
        } else {
          throw new Error("response is null")
        }
        
    } catch (error) {
      this.logger.error("operation failed !! payment with id : "+tx_ref +" failed : ", error)
      return null
    }
    
  }
}
