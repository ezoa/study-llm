import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateTypeDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  description: string;


  @IsOptional()
  forrent?: boolean;

  @IsOptional()
  isresidence?: boolean
}
