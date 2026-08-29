import { Types } from 'mongoose';

/**
 * Version minimale de l'objet Agency pour l'autonomie du module Property
 * Contient seulement les informations essentielles pour les références
 */
export class AgencyObject {
  _id: Types.ObjectId;
  
  // Informations de base
  nom: string;
  description?: string;
  email: string;
  telephone?: string;
  adresse?: string;
  
  // Statut
  enable: boolean;
  
  // Dates
  createdAt: Date;
  updatedAt: Date;
}

/**
 * DTO minimal pour Agency dans les réponses du module Property
 */
export class AgencyDto {
  id: string;
  nom: string;
  description?: string;
  email: string;
  telephone?: string;
  adresse?: string;
  enable: boolean;
  createdAt: Date;
  updatedAt: Date;
}
