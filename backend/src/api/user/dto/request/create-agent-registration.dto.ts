import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength, IsArray, IsBoolean } from 'class-validator';
import { AgencyType } from '../../model/agency.model';

export class CreateAgentRegistrationDto {
    // Step 1: Agent Base Information
    @IsString()
    @IsNotEmpty()
    readonly firstName: string;
  
    @IsString()
    @IsNotEmpty()
    readonly lastName: string;
  
    @IsEmail()
    @IsNotEmpty()
    readonly email: string;
    
    @IsString()
    @MinLength(8)
    readonly contact: string;

    @IsString()
    @MinLength(8)
    readonly password: string;

    @IsOptional()
    @IsString()
    @MinLength(8)
    readonly confirmPassword?: string;

    @IsBoolean()
    readonly acceptTerms: boolean;

    // Step 2: Agency Information
    @IsEnum(AgencyType)
    @IsNotEmpty()
    readonly agencyType: AgencyType;

    // For new agency
    @IsOptional()
    @IsString()
    readonly agencyName?: string;

    @IsOptional()
    @IsString()
    readonly agencyAddress?: string;

    @IsOptional()
    @IsString()
    readonly agencyPhone?: string;

    @IsOptional()
    @IsEmail()
    readonly agencyEmail?: string;

    // For promotion immobilière
    @IsOptional()
    @IsString()
    readonly promotionCompany?: string;

    @IsOptional()
    @IsString()
    readonly experience?: string;

    // For existing agency
    @IsOptional()
    @IsString()
    readonly existingAgencyId?: string;

    // Specializations
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    readonly specializations?: string[];
} 