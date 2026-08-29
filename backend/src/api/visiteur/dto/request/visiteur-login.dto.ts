import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class VisiteurLoginDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}
