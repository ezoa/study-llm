import {  instanceToPlain, plainToClass } from "class-transformer";
import { ReservationEntity } from "../model/reservation.model";
import { ReservationDto } from "../dto/response/reservation.dto";
import { CreateReservationDto } from "../dto/request/create-reservation.dto";

export class ReservationMapper {
    
    static toDto(data : ReservationEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(ReservationDto, item);
    }


    static toEntity(data : Partial<CreateReservationDto>) : ReservationEntity {
        const item = instanceToPlain(data);
        return plainToClass(ReservationEntity, item);
    }                                                                                                                                                                                           
    
}
