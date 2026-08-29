import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { PaymentRepository } from '../repository/payment.repository';
import { InitiateResponse } from 'src/common/payment/dto/initiate.response';
import { PaymentWaveService } from 'src/common/payment/service/wave.service';
import { PaymentResponse } from 'src/common/payment/dto/payment.response';

@Injectable()
export class PaymentService {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly waveService: PaymentWaveService,
  ) {}

  async create(
    serviceName: string,
    serviceId: string,
    amount: number,
    msisdn: string,
  ): Promise<any> {
    const tx_ref = this.waveService.generateIntent();
    const createOfferTypeDto: InitiateResponse = {
      tx_ref,
      amount,
    };
    const paymentObj = await this.paymentRepository.create(
      'Wave',
      serviceName,
      serviceId,
      createOfferTypeDto,
    );

    const response:PaymentResponse = await this.waveService.initiatePayment(msisdn, amount, tx_ref);
    const idPayment = paymentObj._id.toString()
    await this.paymentRepository.update(idPayment, response.data)
    if (response.status == "success") {
      return {
        redirect_uri : response.meta.authorization.redirect_url
      }
    } else {
      return null
    }
    
  }
}
