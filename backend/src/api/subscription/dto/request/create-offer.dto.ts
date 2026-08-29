import { IsString, IsNotEmpty, IsOptional } from "class-validator";

export class CreateOfferDto {
    
    
    @IsString()
    @IsNotEmpty()
    title: string;
  
    @IsString()
    @IsOptional()
    description: string;

    propertyNumber: number;

    durationValidityDays: number;

    @IsNotEmpty()
    price: number;
  }
  
  