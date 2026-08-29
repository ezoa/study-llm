import {  plainToClass } from "class-transformer";
import { SubscriptionDto } from "../dto/response/subscription.dto";
import { SubscriptionEntity } from "../model/subscription.model";

export class SubscriptionMapper {
    
    static toDto(data : SubscriptionEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(SubscriptionDto, item);
    }                                                                                                                                                                                    
    
}
