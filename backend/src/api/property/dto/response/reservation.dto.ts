import { Expose, Type, Transform } from "class-transformer";
import { ReservationStatus } from "../../object/reservation-status.object";
import { UserDto } from "src/api/user/dto/response/user.dto";
import { PropertyFeatureDto } from "./property-feature.dto";


export class ReservationDto {
    @Expose()
    id: string;
  
    @Expose()
    @Type(() => Date)
    debut: Date;
  
    @Expose()
    @Type(() => Date)
    fin: Date;
  
    @Expose()
    description: string;
  
    @Expose()
    price: number;
  
    @Expose()
    status: ReservationStatus;
  
    @Expose()
    userInfo: UserDto;
  
    @Expose()
    additionnal_service : PropertyFeatureDto[]
  
    @Expose()
    enable: boolean;


    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  