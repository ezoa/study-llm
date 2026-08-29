import { Expose, Type, Transform } from "class-transformer";
import { VisiteStatus } from "../../object/visite-status.object";
import { UserDto } from "src/api/user/dto/response/user.dto";


export class VisiteDto {
    @Expose()
    id: string;
  
    @Expose()
    @Type(() => Date)
    wishDate: Date;
  
    @Expose()
    description: string;
  
    @Expose()
    property: any;
  
   
    @Expose()
    status: VisiteStatus;
  
    @Expose()
    userInfo: UserDto;
  
  
    @Expose()
    enable: boolean;


    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  