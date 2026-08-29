import { IsString, IsEnum, IsNumber, IsOptional, IsNotEmpty, IsDateString } from "class-validator";

export class CreateVisiteDto {
    @IsString()
    @IsNotEmpty()
    propertyId: string;
  
    
    @IsNotEmpty()
    @IsDateString()
    wishDate: Date;
   
    @IsOptional()
    description: string;
  
}
  

export class UpdateVisiteDto {
    
    @IsNotEmpty()
    @IsDateString()
    wishDate: Date;
   
    @IsOptional()
    description: string;
  
}
  
  