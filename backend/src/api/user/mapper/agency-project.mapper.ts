import {  instanceToPlain, plainToClass } from "class-transformer";
import { AgencyProjectEntity } from "../model/agency-project.model";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";
import { AgencyProjectDto } from "../dto/response/agency-project.dto";

export class AgencyProjectMapper  {
    
    static toDto(data : AgencyProjectEntity) : AgencyProjectDto {
        const item = instanceToPlain(JSON.parse(JSON.stringify(data)));
        return plainToClass(AgencyProjectDto, item);
    }

    static toEntity(data : Partial<CreateAgencyDto>) : AgencyProjectEntity {
        const item = instanceToPlain(data);
        return plainToClass(AgencyProjectEntity, item);
    }
    
}
