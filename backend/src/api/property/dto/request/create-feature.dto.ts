import { IsString, IsNotEmpty } from "class-validator";

export class CreateFeatureDto {
    @IsString()
    @IsNotEmpty()
    title: string;
  
    @IsString()
    description: string;
  }
  
  