import { IsString, IsNotEmpty, IsOptional } from "class-validator";

export class CreateOfferDto {
    
    
    @IsString()
    @IsNotEmpty()
    title: string;
  
    @IsString()
    @IsOptional()
    description: string;

    publicationNumber: number;

    durationValidityDays: number;

    @IsOptional()
    cooldownPeriodInDays: number;

    @IsOptional()
    hideAnnounceOnPlanTermination: boolean;

    @IsNotEmpty()
    price: number;


    @IsOptional()
    system: boolean;
  }
  
  