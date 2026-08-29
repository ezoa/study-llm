import { IsString, IsEnum, IsNumber, Min, IsDate, IsOptional, IsObject } from "class-validator";
import { ListingType } from "../../object/listing-types.object";
import { PropertyTypeDto } from "../response/property-type.dto";
import { FurnishingStatus } from "../../object/furnishing-status.object";
import { PropertyAmnetyDto } from "../response/property-amnety.dto";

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
  
    @IsObject()
    address: any;

    @IsString()
    addressDetail: any;
  
    
    location: { coordinates : number[] };
      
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

    features: string[];


    amneties: PropertyAmnetyDto[];

  }
  
  