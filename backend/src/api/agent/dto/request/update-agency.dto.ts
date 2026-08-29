import { IsEmail, IsOptional, IsString, IsDateString, IsBoolean } from 'class-validator';

export class UpdateAgencyDto {
  @IsOptional()
  @IsString()
  nom?: string;

  @IsOptional()
  @IsString()
  description?: string;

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

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsBoolean()
  enable?: boolean;
}
