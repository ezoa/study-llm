import { instanceToPlain, plainToClass } from "class-transformer";
import { PublicationEntity } from "../model/publication.model";
import { PublicationDto, PublicationLightDto } from "../dto/response/publication.dto";
import { CreatePublicationDto } from "../dto/request/create-publication.dto";

export class PublicationMapper {
    
    static toDto(data: PublicationEntity): PublicationDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(PublicationDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toLightDto(data: PublicationEntity): PublicationLightDto {
        const item = JSON.parse(JSON.stringify(data));
        
        // Calculer les champs dérivés pour la version light
        if (data.property) {
            item.titre = data.property.nom;
            item.description = data.property.description;
            item.thumbnails = data.property.thumbnails || [];
        } else if (data.projetImmobilier) {
            item.titre = data.projetImmobilier.nom;
            item.description = data.projetImmobilier.description;
            item.thumbnails = data.projetImmobilier.thumbnails || [];
        } else {
            item.titre = 'Publication sans titre';
            item.description = 'Description non disponible';
            item.thumbnails = [];
        }
        
        return plainToClass(PublicationLightDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toEntity(data: Partial<CreatePublicationDto>): PublicationEntity {
        const item = instanceToPlain(data);
        return plainToClass(PublicationEntity, item);
    }

    static toDtoArray(data: PublicationEntity[]): PublicationDto[] {
        return data.map(item => this.toDto(item));
    }

    static toLightDtoArray(data: PublicationEntity[]): PublicationLightDto[] {
        return data.map(item => this.toLightDto(item));
    }
}
