import { IsString, IsNotEmpty } from "class-validator";

export class CreateAmnetyDto {
    @IsString()
    @IsNotEmpty()
    title: string;
  
    @IsString()
    description: string;
  }
  
  