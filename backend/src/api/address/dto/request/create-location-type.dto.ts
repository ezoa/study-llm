import { IsNotEmpty } from "class-validator";

export class CreateLocationTypeDto {
    @IsNotEmpty({message : "Le nom est obligatoire"})
    title!: string;
    description: string;
    @IsNotEmpty({message : "Le code est obligatoire"})
    code: number;

}