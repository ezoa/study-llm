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
    property: Property;
    userInfo: IUserDto;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
  }



  
  
  export interface IReservationSearchDto {
    debut?: Date;
    fin?: Date;
    property?: string;
    status?: string;
    page: number;
    limit: number;
    sortBy?: string;
    user?: string;
    userIsVisitor?: boolean
    sortOrder?: 'asc' | 'desc';
}