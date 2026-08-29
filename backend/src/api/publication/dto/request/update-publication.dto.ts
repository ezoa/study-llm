import { 
    IsString, 
    IsOptional, 
    IsNumber, 
    IsBoolean, 
    IsEnum,
    IsArray,
    Min
} from 'class-validator';
import { PublicationType, BillingMode } from '../../model/publication.model';

export class UpdatePublicationDto {
    // Prix et mode de facturation
    @IsOptional()
    @IsNumber()
    @Min(0, { message: 'Le prix doit être positif' })
    prix?: number;

    @IsOptional()
    @IsEnum(BillingMode, { message: 'Mode de facturation invalide' })
    modeFacturation?: BillingMode;

    // Type de publication
    @IsOptional()
    @IsEnum(PublicationType, { message: 'Type de publication invalide' })
    type?: PublicationType;

    // Enable
    @IsOptional()
    @IsBoolean()
    enable?: boolean;

    // Métadonnées
    @IsOptional()
    @IsBoolean()
    featured?: boolean;

    @IsOptional()
    @IsNumber()
    @Min(0)
    priority?: number;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tags?: string[];
}
