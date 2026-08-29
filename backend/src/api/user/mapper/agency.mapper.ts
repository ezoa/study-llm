import {  instanceToPlain, plainToClass } from "class-transformer";
import { AgencyEntity } from "../model/agency.model";
import { AgencyDto } from "../dto/response/agency.dto";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";

export class AgencyMapper {
    
    static toDto(data : AgencyEntity) : AgencyDto {
        const item = instanceToPlain(JSON.parse(JSON.stringify(data)));
        return plainToClass(AgencyDto, item);
    }

    static toEntity(data : Partial<CreateAgencyDto>) : AgencyEntity {
        const item = instanceToPlain(data);
        return plainToClass(AgencyEntity, item);
    }
    
}
