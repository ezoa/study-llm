
import {
    Injectable,
    Logger,
} from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PropertyService } from 'src/api/property/service/property.service';
import { SubscriptionService } from 'src/api/subscription/service/subscription.service';
  

@Injectable()
export class SubscriptionCronService {
    private readonly logger = new Logger(SubscriptionCronService.name);

    constructor(
      private readonly subscriptionService: SubscriptionService,
      private readonly propertyService: PropertyService,
    ) {}

    @Cron(CronExpression.EVERY_HOUR, {name : "fetchAndDisableExpiredSubscription"})
    async fetchAndDisableExpiredSubscription() {
      this.logger.log('-------------------------------------------------');
      this.logger.log('----=== FETCH EXPIRED SUBSCRIPTION START ===-----');
      this.logger.log('-------------------------------------------------');

      this.logger.log('Search all Subscriptions ');
      const subscriptions = await this.subscriptionService.findAndCompareExpiryDate(new Date())
      this.logger.log(`Found [${subscriptions.length}] Matching Subscriptions `);
      for (let index = 0; index < subscriptions.length; index++) {
        const element = subscriptions[index];

        
        this.logger.log(`disable Subscription ---   `);
        await this.subscriptionService.terminateSubscription(element._id.toString())


        this.logger.log(`Start disable properties of user : [${element.userInfo.contact} - ${element.userInfo.firstName} ]  `);
        await this.propertyService.disablePropertiesOfUser(element.userInfo.id)
      }

      this.logger.log('-------------------------------------------------');
      this.logger.log('----==== FETCH EXPIRED SUBSCRIPTION end ====-----');
      this.logger.log('-------------------------------------------------');
    }
}