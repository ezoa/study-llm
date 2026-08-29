import { IsString, IsNotEmpty, IsOptional } from "class-validator";

export class CreateSubscriptionDto {
    
    @IsString()
    @IsNotEmpty()
    offerId: string;
  
    @IsString()
    @IsOptional()
    transactionId: string;

  }
  
  