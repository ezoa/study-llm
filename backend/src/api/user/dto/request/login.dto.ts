import { IsNotEmpty } from "class-validator";

export class LoginDto {

    @IsNotEmpty({message : "Le contact est obligatoire"})
    contact: string;
    @IsNotEmpty({message : "Le mot de passe est obligatoire"})
    password : string;
}




export class OtpDto {

    @IsNotEmpty({message : "Le contact est obligatoire"})
    contact: string;
    @IsNotEmpty({message : "Le otp est obligatoire"})
    otp : string;
}