import { IsNotEmpty } from "class-validator";

export class LoginAdminDto {

    @IsNotEmpty({message : "L'adresse email est obligatoire"})
    email: string;
    @IsNotEmpty({message : "Le mot de passe est obligatoire"})
    password : string;
}