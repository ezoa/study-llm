import { UserAgencyStatus } from "../../object/user-agency-status.enum";
import { AgentType, UserType } from "../../object/user-type.enum";
import { CreateAgencyDto } from "./create-agency.dto";
import { IsEmail, IsEmpty, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength, Validate, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAgentDto {
    @IsString()
    @IsNotEmpty()
    readonly firstName: string;
  
    @IsString()
    @IsNotEmpty()
    readonly lastName: string;
  
    @IsEmail()
    @IsNotEmpty()
    readonly email: string;
    
    @MinLength(8)
    @IsNotEmpty()
    readonly contact: string;
  
    @IsString()
    @MinLength(8)
    readonly password: string;

    @IsOptional()
    readonly userType?: AgentType;
  
    @IsOptional()
    agency?: string | CreateAgencyDto;
    
    @IsOptional()
    agencyStatus?: UserAgencyStatus;
  
    @IsOptional()
    otp?: string;

    @IsOptional()
    @IsString()
    readonly experience?: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    readonly specializations?: string[];
} 