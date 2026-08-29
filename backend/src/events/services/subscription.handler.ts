import {
  Processor,
  WorkerHost,
} from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { PropertyService } from 'src/api/property/service/property.service';
import { SubscriptionService } from 'src/api/subscription/service/subscription.service';
import { EventType } from 'src/common/cache/constants/event-type.constant';

@Processor('subscriptionQueue')
export class SubscriptionHandlerEvent extends WorkerHost {
  private readonly logger = new Logger(SubscriptionHandlerEvent.name);
  constructor(
    private readonly subscriptionService: SubscriptionService,
    private readonly propertyService: PropertyService,
  ) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    switch (job.name) {
      case EventType.NEW_PROPERTY: {
        this.logger.log(
          `Event received for type : ${EventType.NEW_PROPERTY} and data : ${job.data}`,
        );
        await this.subscriptionService.newPropertyAdded(job.data);
        break;
      }
      case EventType.DISABLE_USER_PROPERTIES: {
        this.logger.log(
          `Event received for type : ${EventType.DISABLE_USER_PROPERTIES} and data : ${job.data}`,
        );
        //await this.propertyService.disablePropertiesOfUser(job.data);
        break;
      }
    }
  }



}
