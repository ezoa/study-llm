import {
  Processor,
  WorkerHost,
} from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
//import { PropertyStatService } from 'src/api/property-archive/service/property-stats.service';
import { EventType } from 'src/common/cache/constants/event-type.constant';

@Processor('statsQueue')
export class PropertyHandlerEvent extends WorkerHost {
  private readonly logger = new Logger(PropertyHandlerEvent.name);
  constructor(
  //  private readonly propertyStatService: PropertyStatService,
  ) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    switch (job.name) {
      case EventType.VIEW_PROPERTY: {
        this.logger.log(
          `Event received for type : ${EventType.VIEW_PROPERTY} and data : ${job.data}`,
        );
      //  await this.propertyStatService.incrementPropertyViews(job.data);
        break;
      }
      
    }
  }



}
