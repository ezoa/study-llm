// Types pour les utilisateurs et l'authentification

export interface IToken {
  accessToken: string;
  refreshToken: string;
  ttl: number;
  ttlRefresh: number;
}

export interface IUserDto {
  id: string;
  nom: string;
  prenoms: string;
  email: string;
  phone: string;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IAgentDto extends IUserDto {
  specialite: string;
  experience: number;
}

export interface IVisiteurDto extends IUserDto {
  // Pas de champs supplémentaires pour les visiteurs
}

// DTOs pour l'authentification
export interface LoginDto {
  email: string;
  password: string;
}

export interface OtpDto {
  email: string;
  otp: string;
}

export interface ICreateUser {
  nom: string;
  prenoms: string;
  email: string;
  phone: string;
  password: string;
}

export interface ICreateAgent extends ICreateUser {
  specialite: string;
  experience: number;
}

export interface ICreateVisiteur extends ICreateUser {
  // Pas de champs supplémentaires
}

export interface IUserSearchDto {
  page?: number;
  limit?: number;
  search?: string;
  enable?: boolean;
}

// DTOs pour les réponses d'authentification
export interface AuthResponse {
  message: string;
  email: string;
}

export interface LoginResponse {
  token: IToken;
  visiteur?: IVisiteurDto;
  agent?: IAgentDto;
}

// DTOs pour l'adhésion d'agence
export interface CreateAdhesionDto {
  agencyId: string;
  agentId: string;
}

export interface ICreateAgencyAdminDto {
  nom: string;
  prenoms: string;
  email: string;
  phone: string;
  password: string;
  agencyName: string;
  agencyAddress: string;
  agencyPhone: string;
  agencyEmail: string;
}

export interface IAgencyDto {
  id: string;
  nom: string;
  description: string;
  date_creation?: Date;
  logo?: string;
  adresse?: string;
  banniere?: string;
  email: string;
  phone: string;
  enable: boolean;
  createdAt: Date;
  updatedAt: Date;
}
