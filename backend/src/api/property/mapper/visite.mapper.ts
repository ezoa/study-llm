import {  instanceToPlain, plainToClass } from "class-transformer";
import { VisiteEntity } from "../model/visite.model";
import { VisiteDto } from "../dto/response/visite.dto";
import { CreateVisiteDto } from "../dto/request/create-visite.dto";

export class VisiteMapper {
    
    static toDto(data : VisiteEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(VisiteDto, item);
    }


    static toEntity(data : Partial<CreateVisiteDto>) : VisiteEntity {
        const item = instanceToPlain(data);
        return plainToClass(VisiteEntity, item);
    }                                                                                                                                                                                           
    
}
