// types/property.ts

import { User } from "./auth";

export enum ListingType {
  RENT = "rent",
  SALE = "sale",
  BOTH = "both",
}

export interface PropertyType {
  id: string;
  title: string;
  description: string;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  place_id: number;
  licence: string;
  osm_type: string;
  osm_id: number;
  lat: string;
  lon: string;
  class: string;
  type: string;
  place_rank: number;
  importance: number;
  addresstype: string;
  name: string;
  display_name: string;
  address: {
    highway?: string;
    road?: string;
    residential?: string;
    suburb?: string;
    city?: string;
    state?: string;
    "ISO3166-2-lvl4"?: string;
    country?: string;
    country_code?: string;
  };
  boundingbox: string[];
}

export interface Location {
  latitude: {
    latitude: {
      type: string;
      coordinates: number[];
    };
    longitude: number;
  };
  longitude: number;
}

export enum FurnishingStatus {
  FURNISHED = "furnished",
  SEMI_FURNISHED = "semi_furnished",
  UNFURNISHED = "unfurnished",
}

export enum PropertyStatus {
  AVAILABLE = "available",
  UNDER_CONTRACT = "under_contract",
  SOLD = "sold",
  RENTED = "rented",
  OFF_MARKET = "off_market",
  MAINTENANCE = "maintenance",
}

// export interface PropertyFormData {
//   id: string;
//   title: string;
//   description: string;
//   propertyType: PropertyType;
//   listingType: ListingType;
//   furnishingStatus: FurnishingStatus;
//   address: Address;
//   addressDetail: string;
//   location: Location;
//   price: number;
//   rentalPrice?: number;
//   floors: number;
//   squareFootage: number;
//   halfBaths: number;
//   bedrooms: number;
//   bathrooms: number;
//   parkingSpaces: number;
//   yearBuilt: string;
//   features: string[];
//   images: string[];
//   videos: string[];
//   virtualTour?: string;
//   isFeatured: boolean;
//   enable: boolean;
//   rating: number;
//   isSmokingAllowed: boolean;
//   isPetFriendly: boolean;
//   insuranceCost: number;
//   propertyTax: number;
//   maintenanceFee: number;
//   createdAt: string;
//   updatedAt: string;
//   status: PropertyStatus;
//   reservations: any[];
// }

export interface Visit {
  id: string;
  wishDate: string;
  description: string;
  status: "new" | "accepted" | "rejected" | "cancelled";
  userInfo: {
    firstName: string;
    lastName: string;
    email: string;
    contact: string;
  };
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

// types/property.ts

// ... autres interfaces et enums existants ...

interface Agency {
  id: string;
  title: string;
  description: string;
  email: string;
  contact: string;
  isActive: boolean;
  enable: boolean;
  establismentDate: string;
  createdAt: string;
  updatedAt: string;
}

// interface UserInfo {
//   id: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   contact: string;
//   userType: string;
//   agency: Agency;
//   adminAgency: boolean;
//   enable: boolean;
//   createdAt: string;
//   updatedAt: string;
//   lastConnexion: string;
// }

interface Reservation {
  id: string;
  debut: string;
  fin: string;
  description: string;
  price: number;
  property: string;
  status: string;
  userInfo: User;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyFormData {
  id: string;
  title: string;
  description: string;
  propertyType: PropertyType;
  listingType: ListingType;
  furnishingStatus: FurnishingStatus;
  address: Address;
  addressDetail: string;
  location: Location;
  price: number;
  rentalPrice?: number;
  floors: number;
  squareFootage: number;
  halfBaths: number;
  isFavorite: boolean;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  yearBuilt: string;
  features: string[];
  contents?: string[];
  amenities?: string[];
  images: string[];
  videos: string[];
  virtualTour?: string;
  isFeatured: boolean;
  enable: boolean;
  rating: number;
  isSmokingAllowed: boolean;
  isPetFriendly: boolean;
  insuranceCost: number;
  propertyTax: number;
  maintenanceFee: number;
  createdAt: string;
  updatedAt: string;
  status: PropertyStatus;
  // Nouvelles propriétés
  ownerId: string;
  owner: User;
  visites: Visit[];
  reservations: Reservation[];
}
