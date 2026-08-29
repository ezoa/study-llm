import { IsString, IsEnum, IsNumber, Min, IsDate, IsOptional } from "class-validator";
import { ListingType } from "../../object/listing-types.object";
import { PropertyTypeDto } from "../response/property-type.dto";
import { FurnishingStatus } from "../../object/furnishing-status.object";

export class CreatePropertyDto {
    @IsString()
    title: string;
  
    @IsString()
    description: string;
  
    propertyType: PropertyTypeDto;
  
    @IsEnum(ListingType)
    listingType: ListingType;

    
    @IsOptional()
    @IsEnum(FurnishingStatus)
    furnishingStatus: FurnishingStatus;
  
    @IsString()
    address: string;
  
    city: any;

    location: any;
      
    price: number;

    rentalPrice: number;
  
    floors: number;
   
    squareFootage: number;
  
    halfBaths: number;

    bedrooms: number;
  
    bathrooms: number;

    parkingSpaces?: number;
  
    @IsOptional()
    yearBuilt: string;

    contents: string[]

    amenities: string[];



    features: string[];
  }
  
  