import { IsString, IsNotEmpty, IsOptional } from "class-validator";

export class CreateFeatureDto {
    @IsString()
    @IsNotEmpty()
    title: string;
  
    @IsOptional()
    @IsString()
    description: string;
  }
  
  