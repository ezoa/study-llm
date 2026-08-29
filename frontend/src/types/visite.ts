import { Property } from "./property";
import { IUserDto } from "./user";

export interface CreateVisite {
    propertyId: string;
    wishDate: Date;
    description?: string;
  
}
  


export interface VisiteDto {
    id: string;
    wishDate: Date;
    description: string;
    property: Property;
    status: string;
    userInfo: IUserDto;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
  }