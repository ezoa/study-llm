import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';
import { PropertyTypeDto } from '../response/property-type.dto';
import { LocationObject } from '../../object/location.object';

export class CreatePropertyDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  propertyType: PropertyTypeDto;

  @IsOptional()
  forrent?: boolean;

  @IsObject()
  address: any;

  @IsOptional()
  @IsObject()
  coordinates?: LocationObject;
    

  @IsString()
  addressDetail: any;

  price: number;

  rentalMode?: string;

  @IsOptional()
  floors: number = 1;

  squareFootage: number;

  @IsOptional()
  halfBaths: number;

  @IsOptional()
  bedrooms: number;

  @IsOptional()
  bathrooms: number;

  ownerId: string;

  parkingSpaces?: number;

  @IsOptional()
  yearBuilt: string;

  contents: string[];

  features: string[];

  enable: boolean;

  amneties: string[];
}
