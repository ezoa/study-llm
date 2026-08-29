import { Expose, Type } from "class-transformer";
import { PropertyTypeDto } from "./property-type.dto";
import { PropertyAmnetyDto } from "./property-amnety.dto";
import { AgentDto } from "../../object/agent.object";
import { AgencyDto } from "../../object/agency.object";
import { ZoneDto } from "../../object/zone.object";

// DTO pour LocationObject avec exposition des champs
export class LocationObjectDto {
  @Expose()
  placeId: string;

  @Expose()
  name: string;

  @Expose()
  subtitle: string;

  @Expose()
  formattedAddress: string;

  @Expose()
  latitude: number;

  @Expose()
  longitude: number;

  @Expose()
  city: string;

  @Expose()
  subLocality: string;

  @Expose()
  country: string;

  @Expose()
  areas: string[];

  @Expose()
  googleMapsUri: string;

  @Expose()
  timeZone: string;
}

export class PropertyDto {
    @Expose()
    id: string;
  
    @Expose()
    nom: string;
  
    @Expose()
    description: string;
  
    @Expose()
    @Type(() => PropertyTypeDto)
    typePropriete: PropertyTypeDto;
  
    @Expose()
    enable: boolean;

    // Caractéristiques
    @Expose()
    nombreChambres?: number;
  
    @Expose()
    nombreSallesBain?: number;
  
    @Expose()
    nombreSallesDouche?: number;
  
    @Expose()
    nombreParking?: number;
  
    @Expose()
    contientPiscine: boolean;
  
    @Expose()
    contientJacuzzi: boolean;
  
    @Expose()
    surfaceHabitable?: number;
  
    @Expose()
    surfaceTotale?: number;
  
    @Expose()
    anneeConstruction?: number;
  
    @Expose()
    nombreNiveaux?: number;

    // Commodités
    @Expose()
    @Type(() => PropertyAmnetyDto)
    commodites: PropertyAmnetyDto[];
  
    // Photos
    @Expose()
    photos: string[];

    @Expose()
    thumbnails: string[];
  
    // Localisation
    @Expose()
    @Type(() => ZoneDto)
    localisation: ZoneDto;

    // Statistiques
    @Expose()
    nombreVues?: number;
  
    @Expose()
    nombreFavoris?: number;
  
    @Expose()
    nombreMessages?: number;
  
    @Expose()
    nombreReservations?: number;
  
    @Expose()
    nombreVisites?: number;

    // Références
    @Expose()
    @Type(() => AgentDto)
    agent?: AgentDto;

    @Expose()
    @Type(() => AgencyDto)
    agency?: AgencyDto;
  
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
  nom: string;

  @Expose()
  enable: boolean;

  @Expose()
  surfaceHabitable?: number;

  @Expose()
  surfaceTotale?: number;

  @Expose()
  nombreChambres?: number;

  @Expose()
  nombreSallesBain?: number;

  @Expose()
  photos: string[];

  @Expose()
  @Type(() => LocationObjectDto)
  localisation: LocationObjectDto;

  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}
