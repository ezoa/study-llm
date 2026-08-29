import { Expose, Type, Transform } from "class-transformer";
import { FurnishingStatus } from "../../object/furnishing-status.object";
import { ListingType } from "../../object/listing-types.object";
import { PropertyStatus } from "../../object/property-status.object";
import { PropertyTypeDto } from "./property-type.dto";
import { PropertyAmnetyDto } from "./property-amnety.dto";
import { ReservationDto } from "./reservation.dto";


export class PropertyDto {
    @Expose()
    id: string;
  
    @Expose()
    title: string;
  
    @Expose()
    description: string;
  
    @Expose()
    propertyType: PropertyTypeDto;
  
    @Expose()
    listingType: ListingType;
  
    @Expose()
    status: PropertyStatus;
  
    @Expose()
    price: number;
  
    @Expose()
    rentalPrice?: number;
  
    @Expose()
    squareFootage: number;
  
    @Expose()
    bedrooms: number;
  
    @Expose()
    bathrooms: number;
  
    @Expose()
    halfBaths: number;
  
    @Expose()
    yearBuilt: string;
  
    @Expose()
    floors: number;
  
    @Expose()
    parkingSpaces?: number;
  
    @Expose()
    furnishingStatus: FurnishingStatus;
  
    @Expose()
    address: any;
  
    @Expose()
    addressDetail: string;
  
    @Expose()
    state: string;
  
    @Expose()
    zipCode: string;
  
    @Expose()
    country: string;
  
    @Expose()
    @Transform(({ value }) => ({
      latitude: value,
      longitude: 0
    }))
    location: {
      latitude: any;
      longitude: number;
    };
  
    @Expose()
    images: string[];

    @Expose()
    thumbnails: string[];
  
    @Expose()
    amneties: PropertyAmnetyDto[];
  
    @Expose()
    features: string[];

    @Expose()
    reservations: ReservationDto[];
  
    @Expose()
    virtualTour?: string;
  
    @Expose()
    isPetFriendly: boolean;
  
    @Expose()
    isSmokingAllowed: boolean;
  
    @Expose()
    rating: number;
  
    @Expose()
    isActive: boolean;
  
    @Expose()
    isFeatured: boolean;

    @Expose()
    isFavorite: boolean;
  
    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  




  
export class PropertyLightDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  listingType: ListingType;

  @Expose()
  status: PropertyStatus;

  @Expose()
  price: number;

  @Expose()
  rentalPrice?: number;

  @Expose()
  furnishingStatus: FurnishingStatus;

  @Expose()
  address: any;

  @Expose()
  addressDetail: string;

  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}
