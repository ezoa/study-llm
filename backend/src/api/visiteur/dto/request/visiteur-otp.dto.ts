import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VisiteurOtpRequestDto {
  @ApiProperty({
    description: 'Email du visiteur',
    example: 'john.doe@example.com'
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}

export class VisiteurOtpVerifyDto {
  @ApiProperty({
    description: 'Email du visiteur',
    example: 'john.doe@example.com'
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
