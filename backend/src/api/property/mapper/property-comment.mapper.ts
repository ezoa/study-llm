import {  instanceToPlain, plainToClass } from "class-transformer";
import { PropertyCommentEntity } from "../model/property-comment.model";
import { PropertyCommentDto } from "../dto/response/property-comment.dto";
import { CreateCommentDto } from "../dto/request/create-comment.dto";

export class PropertyCommentMapper {
    
    static toDto(data : PropertyCommentEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyCommentDto, item);
    }


    static toEntity(data : Partial<CreateCommentDto>) : PropertyCommentEntity {
        const item = instanceToPlain(data);
        return plainToClass(PropertyCommentEntity, item);
    }                                                                                                                                                                                           
    
}
