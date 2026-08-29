import { Property } from "./property";
import { IUserDto } from "./user";

export interface CreateReservation {
    propertyId: string;
    debut: Date;
    fin: Date;
    price: number;
    description?: string;
  
}
  



export interface RedirectPayment {
    redirect_uri: string;
  
  
}
  


export interface ReservationDto {
    id: string;
    debut: Date;
    fin: Date;
    description: string;
    price: number;
    status: string;
    userInfo: IUserDto;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
  }