import { IsString, IsNotEmpty } from "class-validator";

export class CreateTypeDto {
    @IsString()
    @IsNotEmpty()
    title: string;
  
    @IsString()
    description: string;
  }
  
  