import { IsString, IsNotEmpty, IsOptional, IsArray } from 'class-validator';

export class CreateTypeDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsOptional()
  enable?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  restricted_fields?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  required_fields?: string[];
}
