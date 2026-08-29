import { 
    IsString, 
    IsNotEmpty, 
    IsNumber, 
    IsOptional, 
    IsBoolean, 
    IsMongoId,
    IsEnum,
    IsArray,
    ValidateIf,
    Min,
    IsObject
} from 'class-validator';
import { PublicationType, BillingMode } from '../../model/publication.model';

export class CreatePublicationDto {
    // Soit propertyId soit projetImmobilierId (mutuellement exclusifs)
    @ValidateIf(o => !o.projetImmobilierId)
    @IsMongoId({ message: 'ID de propriété invalide' })
    @IsOptional()
    propertyId?: string;

    @ValidateIf(o => !o.propertyId)
    @IsMongoId({ message: 'ID de projet immobilier invalide' })
    @IsOptional()
    projetImmobilierId?: string;

    // Agent (obligatoire)
    @IsMongoId({ message: 'ID d\'agent invalide' })
    @IsNotEmpty()
    agentId: string;

    // Agency (optionnel)
    @IsOptional()
    @IsMongoId({ message: 'ID d\'agence invalide' })
    agencyId?: string;

    // Prix et mode de facturation
    @IsNumber()
    @Min(0, { message: 'Le prix doit être positif' })
    prix: number;

    @IsEnum(BillingMode, { message: 'Mode de facturation invalide' })
    modeFacturation: BillingMode;

    // Type de publication
    @IsEnum(PublicationType, { message: 'Type de publication invalide' })
    type: PublicationType;

    // Enable
    @IsOptional()
    @IsBoolean()
    enable?: boolean;

    // Métadonnées optionnelles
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
