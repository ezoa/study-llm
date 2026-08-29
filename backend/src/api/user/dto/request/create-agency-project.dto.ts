import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateAgencyProjectDto {
    @IsString()
    @IsNotEmpty() 
    title: string;
    
    
    @IsString()
    @IsOptional() 
    description?: string;
    
    @IsString()
    @IsNotEmpty() 
    agency: string; // ID de l'agence
    
    contents?: string[];
  }
  
  