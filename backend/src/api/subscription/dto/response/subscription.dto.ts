import { Expose, Type, Transform } from "class-transformer";
import { SubscriptionStatus } from "../../object/subscription-status.object";
import { UserDto } from "src/api/user/dto/response/user.dto";


export class SubscriptionDto {
    @Expose()
    id?: string;

    @Expose()
    offer: any;
  
    @Expose()
    publicationNumberCounter: number;
  
    @Expose()
    durationDaysCounter: number;
  
    @Expose()
    status: SubscriptionStatus;
  
    @Expose()
    userInfo: UserDto;
  

    @Expose()
    transactionId: string;

    @Expose()
    expiryDate?: Date;
  
   
    @Expose()
    enable?: boolean;

    @Expose()
    @Type(() => Date)
    createdAt?: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt?: Date;
  }
  