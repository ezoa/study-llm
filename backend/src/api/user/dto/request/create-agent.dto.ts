import { UserAgencyStatus } from "../../object/user-agency-status.enum";
import { AgentType, UserType } from "../../object/user-type.enum";
import { CreateAgencyDto } from "./create-agency.dto";
import { IsEmail, IsEmpty, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength, Validate, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';


export class CreateAgentDto {
    @IsString()
    @IsNotEmpty()
    readonly firstName: string;
  
    @IsString()
    @IsNotEmpty()
    readonly lastName: string;
  
    
    @MinLength(8)
    @IsNotEmpty()
    readonly contact: string;
  
    @IsOptional()
    readonly email: string;
  
    
    @IsOptional()
    readonly userType: AgentType;
  
    @IsOptional()
    @ValidateNested()
    @Type(() => CreateAgencyDto)
    agency?: CreateAgencyDto;
    
    
    @IsOptional()
    agencyStatus?: UserAgencyStatus;
  
    
    @IsOptional()
    otp?: string;
  
  
  
    @IsString()
    @MinLength(8)
    readonly password: string;
} 