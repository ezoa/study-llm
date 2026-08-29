import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
    @IsNotEmpty({ message: 'Le contact est obligatoire' })
    contact: string;
    @IsNotEmpty({ message: 'Le mot de passe est obligatoire' })
    password: string;
}

export class OtpDto {
    @IsNotEmpty()
    contact: string;
    @IsNotEmpty()
    otp: string;
}

export class RefreshTokenDto {
    @IsNotEmpty()
    refreshToken: string;
}

export class ForgotPasswordDto {
    @IsNotEmpty()
    contact: string;
}

export class ResetPasswordDto {
    @IsNotEmpty()
    contact: string;
    @IsNotEmpty()
    newPassword: string;
    @IsNotEmpty()
    otp: string;
} 