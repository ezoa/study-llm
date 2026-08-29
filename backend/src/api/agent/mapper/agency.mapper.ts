import { instanceToPlain, plainToClass } from "class-transformer";
import { AgencyEntity } from "../model/agency.model";
import { AgencyDto, AgencyLightDto } from "../dto/response/agency.dto";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";

export class AgencyMapper {
    
    static toDto(data: AgencyEntity): AgencyDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(AgencyDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toLightDto(data: AgencyEntity): AgencyLightDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(AgencyLightDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toEntity(data: Partial<CreateAgencyDto>): AgencyEntity {
        const item = instanceToPlain(data);
        return plainToClass(AgencyEntity, item);
    }

    static toDtoArray(data: AgencyEntity[]): AgencyDto[] {
        return data.map(item => this.toDto(item));
    }

    static toLightDtoArray(data: AgencyEntity[]): AgencyLightDto[] {
        return data.map(item => this.toLightDto(item));
    }
}