import { 
    IsString, 
    IsNotEmpty, 
    IsOptional, 
    IsBoolean, 
    IsArray,
    ValidateNested
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateProjectItemDto } from './create-project-item.dto';

export class CreateProjectDto {
    @IsString()
    @IsNotEmpty()
    nom: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsOptional()
    @IsBoolean()
    enable?: boolean;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    contents?: string[]; // Images en base64 pour les photos du projet

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateProjectItemDto)
    items?: CreateProjectItemDto[];
}
