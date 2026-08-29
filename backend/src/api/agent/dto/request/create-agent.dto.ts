import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength, IsBoolean, IsMongoId } from 'class-validator';

export class CreateAgentDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  prenom: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Le numéro de téléphone doit contenir au moins 8 caractères' })
  phone: string;

  @IsOptional()
  @IsString()
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  password?: string;

  @IsOptional()
  @IsMongoId({ message: 'ID d\'agence invalide' })
  agency?: string;

  @IsOptional()
  @IsBoolean()
  enable?: boolean;

  @IsOptional()
  @IsBoolean()
  is_admin?: boolean;
}