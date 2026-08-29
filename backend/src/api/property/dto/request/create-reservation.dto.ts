import { IsString, IsEnum, IsNumber, Min, IsDate, IsOptional, IsObject, IsNotEmpty, IsDateString } from "class-validator";
import { PropertyFeatureDto } from "../response/property-feature.dto";

export class CreateReservationDto {
    @IsString()
    @IsNotEmpty()
    propertyId: string;
  
    @IsDateString()
    debut: Date;
  
    @IsDateString()
    fin: Date;
    
    @IsNumber()
    price: number;
  
    
    @IsOptional()
    description: string;
  
    @IsOptional()
    additionnal_service : PropertyFeatureDto[]
  

  }
  
  