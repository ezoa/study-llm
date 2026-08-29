import { instanceToPlain, plainToClass } from "class-transformer";
import { VisiteurEntity } from "../model/visiteur.model";
import { VisiteurDto, VisiteurLightDto } from "../dto/response/visiteur.dto";
import { CreateVisiteurDto } from "../dto/request/create-visiteur.dto";

export class VisiteurMapper {
    
    static toDto(data: VisiteurEntity): VisiteurDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(VisiteurDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toLightDto(data: VisiteurEntity): VisiteurLightDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(VisiteurLightDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toEntity(data: Partial<CreateVisiteurDto>): VisiteurEntity {
        const item = instanceToPlain(data);
        return plainToClass(VisiteurEntity, item);
    }

    static toDtoArray(data: VisiteurEntity[]): VisiteurDto[] {
        return data.map(item => this.toDto(item));
    }

    static toLightDtoArray(data: VisiteurEntity[]): VisiteurLightDto[] {
        return data.map(item => this.toLightDto(item));
    }
}
