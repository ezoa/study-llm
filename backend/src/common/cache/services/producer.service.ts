import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Queue } from 'bull';

@Injectable()
export class ProducerService {
   private readonly logger = new Logger(ProducerService.name);
  constructor(
    @InjectQueue('subscriptionQueue') private subscriptionQueue: Queue,
    @InjectQueue('paymentQueue') private paymentQueue: Queue,
    @InjectQueue('notificationQueue') private notificationQueue: Queue,
    @InjectQueue('statsQueue') private statsQueue: Queue,
  ) {}

  async pushSubscriptionEvent(eventType: string, data: any) {
    this.logger.log(`(subscriptionQueue) | Push event with name [${eventType}] with data : ${data} `)
    await this.subscriptionQueue.add(eventType, data, {
      attempts: 3, // Retry 3 times if fails
      backoff: 1000, // 1s delay between retries
      removeOnComplete: true
    });
  }


  async pushStatsEvent(eventType: string, data: any) {
    this.logger.log(`(statsQueue) | Push event with name [${eventType}] with data : ${data} `)
    await this.statsQueue.add(eventType, data, {
      attempts: 3, // Retry 3 times if fails
      backoff: 1000, // 1s delay between retries
      removeOnComplete: true
    });
  }

  async pushPaymentEvent(eventType: string, data: any) {
    this.logger.log(`(paymentQueue) | Push event with name [${eventType}] with data : ${data} `)
    await this.paymentQueue.add(eventType, data, {
        attempts: 3, // Retry 3 times if fails
        backoff: 1000, // 1s delay between retries
      });
  }

  async pushNotificationEvent(eventType: string, data: any) {
    this.logger.log(`(notificationQueue) | Push event with name [${eventType}] with data : ${data} `)
    await this.notificationQueue.add(eventType, data, {
        attempts: 3, // Retry 3 times if fails
        backoff: 1000, // 1s delay between retries
      });
  }
}
