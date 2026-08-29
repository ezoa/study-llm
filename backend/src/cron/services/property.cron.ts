
import {
    Injectable,
    Logger,
} from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
//import { PropertyStatService } from 'src/api/property/service/property-stats.service';

@Injectable()
export class PropertyCronService {
    private readonly logger = new Logger(PropertyCronService.name);

    constructor(
      //private readonly propertyStatService: PropertyStatService,
    ) {}

    @Cron(CronExpression.EVERY_HOUR, {name : "fetchAndDisableExpiredViewsProperties"})
    async fetchAndDisableExpiredViewsProperties() {
      this.logger.log('----=== FETCH EXPIRED PROPERTIES VIEWS START ===-----');
    
      //const views = await this.propertyStatService.findAndCompareExpiryDate(new Date())
      //this.logger.log(`Found [${views.length}] Matching Subscriptions `);
      //this.propertyStatService.disable(views.map(item => item._id.toString()))

      this.logger.log('----==== FETCH EXPIRED PROPERTIES VIEWS END ====-----');
    }
}