import { Types } from 'mongoose';
import { Expose } from 'class-transformer';

/**
 * Version minimale de l'objet Agent pour l'autonomie du module Property
 * Contient seulement les informations essentielles pour les références
 */
export class AgentObject {
  _id: Types.ObjectId;
  
  // Informations de base
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  
  // Statut
  enable: boolean;
  
  // Dates
  createdAt: Date;
  updatedAt: Date;
}

/**
 * DTO minimal pour Agent dans les réponses du module Property
 */
export class AgentDto {
  id: string;
  @Expose()
  nom: string;
  @Expose()
  prenom: string;
  @Expose()
  email: string;
  @Expose()
  telephone?: string;
  @Expose()
  enable: boolean;
  @Expose()
  createdAt: Date;
  @Expose()
  updatedAt: Date;
}
