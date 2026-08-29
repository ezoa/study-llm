import { IsEmail, IsNotEmpty, IsOptional, IsString, IsDateString } from 'class-validator';

export class CreateAgencyDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsOptional()
  @IsDateString()
  date_creation?: string;

  @IsOptional()
  @IsString()
  logo_base64?: string; // base64 string pour upload

  @IsOptional()
  @IsString()
  adresse?: string;

  @IsOptional()
  @IsString()
  banniere_base64?: string; // base64 string pour upload

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsOptional()
  enable?: boolean;
}