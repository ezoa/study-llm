import { Expose, Type, Transform } from "class-transformer";
import { UserDto } from "src/api/user/dto/response/user.dto";


export class PropertyCommentDto {
    @Expose()
    id: string;
  
    @Expose()
    message: string;
  
    @Expose()
    property: any;
  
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
  