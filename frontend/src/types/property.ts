// Types pour les propriétés et publications

import { IAgentDto, IAgencyDto } from "./user";

export interface LocalisationDto {
  placeId: string;
  name?: string;
  subtitle?: string;
  formattedAddress?: string;
  latitude?: number;
  longitude?: number;
  city?: string;
  subLocality?: string;
  country?: string;
  areas?: string[];
  googleMapsUri?: string;
  timeZone?: string;
}

export interface IPropertyDto {
  id: string;
  nom: string;
  description: string;
  typePropriete: IPropertyTypeDto;
  enable: boolean;
  nombreChambres: number;
  nombreSallesBain: number;
  nombreSallesDouche: number;
  nombreParking: number;
  contientPiscine: boolean;
  contientJacuzzi: boolean;
  surfaceHabitable: number;
  surfaceTotale: number;
  anneeConstruction: number;
  nombreNiveaux: number;
  commodites: string[];
  photos: string[];
  thumbnails: string[];
  localisation: LocalisationDto;
  agent: IAgentDto | null;
  agency: IAgencyDto | null;
  nombreVues: number;
  nombreFavoris: number;
  nombreMessages: number;
  nombreReservations: number;
  nombreVisites: number;
  createdAt: string;
  updatedAt: string;
}

export interface ICreatePropertyDto {
  nom: string;
  description: string;
  typePropriete: string;
  nombreChambres: number;
  nombreSallesBain: number;
  nombreSallesDouche: number;
  nombreParking: number;
  contientPiscine: boolean;
  contientJacuzzi: boolean;
  surfaceHabitable: number;
  surfaceTotale: number;
  anneeConstruction: number;
  nombreNiveaux: number;
  commodites: string[];
  contents: string[];
  localisation: LocalisationDto;
  agent?: string ;
  agency?: string;
}

// Types pour les projets immobiliers
export interface IProjectDto {
  id: string;
  nom: string;
  description: string;
  type: 'RESIDENTIEL' | 'COMMERCIAL' | 'MIXTE';
  statut: 'EN_COURS' | 'TERMINE' | 'EN_ATTENTE';
  budget: number;
  dateDebut: string;
  dateFin: string;
  localisation: LocalisationDto;
  agent: string;
  agency: string;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateProjectDto {
  nom: string;
  description: string;
  type: 'RESIDENTIEL' | 'COMMERCIAL' | 'MIXTE';
  statut: 'EN_COURS' | 'TERMINE' | 'EN_ATTENTE';
  budget: number;
  dateDebut: string;
  dateFin: string;
  localisation: LocalisationDto;
  agent: string;
  agency: string;
  enable: boolean;
}

// Types pour les publications
export interface IPublicationDto {
  id: string;
  property: IPropertyDto | null;
  projetImmobilier: IProjectDto | null;
  agent: IAgentDto | null;
  agency: IAgencyDto | null;
  prix: number;
  modeFacturation: string;
  type: string;
  enable: boolean;
  nombreVues: number;
  nombreFavoris: number;
  nombreContacts: number;
  featured: boolean;
  priority: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ICreatePublicationDto {
  propertyId: string | null;
  projetImmobilierId: string | null;
  agentId: string;
  agencyId: string;
  prix: number;
  modeFacturation: string;
  type: string;
  featured?: boolean;
  priority?: number;
  tags?: string[];
}

// Types pour les commentaires
export interface ICommentDto {
  id: string;
  publicationId: string;
  visiteurId: string;
  contenu: string;
  note: number;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateCommentDto {
  contenu: string;
  note: number;
}

// Types pour les favoris
export interface IFavoriteDto {
  id: string;
  publicationId: string;
  visiteurId: string;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateFavoriteDto {
  visiteurId: string;
}

// Types pour les types de propriétés
export interface IPropertyTypeDto {
  id: string;
  nom: string;
  description: string;
  enable: boolean;
  restricted_fields: string[];
  required_fields: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreatePropertyTypeDto {
  nom: string;
  description?: string;
  enable?: boolean;
  restricted_fields?: string[];
  required_fields?: string[];
}
