import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AgentOtpRequestDto {
  @ApiProperty({
    description: 'Email de l\'agent',
    example: 'agent@example.com'
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}

export class AgentOtpVerifyDto {
  @ApiProperty({
    description: 'Email de l\'agent',
    example: 'agent@example.com'
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'Code OTP de 6 chiffres',
    example: '123456'
  })
  @IsString()
  @IsNotEmpty()
  @Length(6, 6, { message: 'L\'OTP doit contenir exactement 6 chiffres' })
  otp: string;
}
