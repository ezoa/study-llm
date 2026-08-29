import {  IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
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
  otp?: string;



  @IsString()
  @MinLength(8)
  readonly password: string;
}



export class CreateUserFromSocialDto {
  @IsString()
  @IsNotEmpty()
  readonly firstName: string;

  @IsString()
  @IsNotEmpty()
  readonly lastName: string;



  @IsString()
  @IsNotEmpty()
  readonly email: string;
}
