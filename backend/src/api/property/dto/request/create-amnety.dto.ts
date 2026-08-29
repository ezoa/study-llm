import { IsString, IsNotEmpty, IsOptional } from "class-validator";

export class CreateAmnetyDto {
    @IsString()
    @IsNotEmpty()
    nom: string;
  
    @IsOptional()
    @IsString()
    description: string;

    @IsOptional()
    enable?: boolean;
  }
  
  