import { IsString, IsEnum, IsNumber, Min } from "class-validator";
import { ListingType } from "../../object/listing-types.object";
import { PropertyType } from "../../object/property-types.object";

export class CreatePropertyDto {
    @IsString()
    title: string;
  
    @IsString()
    description: string;
  
    @IsEnum(PropertyType)
    propertyType: PropertyType;
  
    @IsEnum(ListingType)
    listingType: ListingType;
  
    @IsString()
    address: string;
  
    @IsString()
    city: string;
  
    @IsString()
    state: string;
  
    @IsString()
    zipCode: string;
  
    @IsString()
    country: string;
  
    @IsNumber()
    @Min(0)
    price: number;
  
    @IsNumber()
    @Min(0)
    squareFootage: number;
  
    @IsNumber()
    @Min(0)
    bedrooms: number;
  
    @IsNumber()
    @Min(0)
    bathrooms: number;
  
    @IsNumber()
    @Min(0)
    yearBuilt: number;

    contents: string[]
  }
  
  