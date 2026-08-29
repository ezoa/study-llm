import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class AgentLoginDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}
