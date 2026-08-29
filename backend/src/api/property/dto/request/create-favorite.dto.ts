import { IsString, IsNotEmpty } from "class-validator";

export class CreateFavoriteDto {
    user: string;

    properties: string[];
  }
  
  