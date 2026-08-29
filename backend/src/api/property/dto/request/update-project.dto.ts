import { 
    IsString, 
    IsOptional, 
    IsBoolean, 
    IsArray
} from 'class-validator';

export class UpdateProjectDto {
    @IsOptional()
    @IsString()
    nom?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsBoolean()
    enable?: boolean;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    contents?: string[]; // Nouvelles images en base64 pour les photos du projet
}
