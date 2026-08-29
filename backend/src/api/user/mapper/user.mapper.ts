import {  instanceToPlain, plainToClass } from "class-transformer";
import { UserEntity } from "../model/user.model";
import { UserDto } from "../dto/response/user.dto";
import { CreateUserDto } from "../dto/request/create-user.dto";

export class UserMapper {
    
    static toDto(data : UserEntity) : any {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(UserDto, item);
    }


    static toEntity(data : Partial<CreateUserDto>) : UserEntity {
        const item = instanceToPlain(data);
        return plainToClass(UserEntity, item);
    }                                                                                                                                                                                           
    
}
