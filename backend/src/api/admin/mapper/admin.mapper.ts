import {  instanceToPlain, plainToClass } from "class-transformer";
import { AdminEntity } from "../../admin/model/admin.model";
import { AdminDto } from "../dto/response/admin.dto";
import { CreateAdminDto } from "../dto/request/create-admin.dto";

export class AdminMapper {
    
    static toDto(data : AdminEntity) : any {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(AdminDto, item);
    }


    static toEntity(data : Partial<CreateAdminDto>) : AdminEntity {
        const item = instanceToPlain(data);
        return plainToClass(AdminEntity, item);
    }                                                                                                                                                                                           
    
}
