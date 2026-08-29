import { IsNotEmpty } from "class-validator";
import { LocationTypeDto } from "../response/location-type.dto";
import { LocationDto } from "../response/location.dto";

export class CreateLocationDto {
    @IsNotEmpty({message : "Le titre est obligatoire"})
    title!: string;
    description: string;
    @IsNotEmpty({message : "Le type est obligatoire"})
    type: LocationTypeDto;
    parent: LocationDto

}