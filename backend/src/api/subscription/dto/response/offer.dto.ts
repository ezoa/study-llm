import { Expose, Type, Transform } from "class-transformer";


export class OfferDto {
    @Expose()
    id: string;

    @Expose()
    title: string;
  
    @Expose()
    publicationNumber: number;
  
    @Expose()
    durationValidityDays: number;
  
    @Expose()
    description: string;
  
    @Expose()
    price: number;
  
    
    @Expose()
    cooldownPeriodInDays: number;

    @Expose()
    hideAnnounceOnPlanTermination: boolean;
   
    @Expose()
    enable: boolean;


    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  