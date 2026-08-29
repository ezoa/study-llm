export interface Agency {
  id: number;
  title: string;
  description: string;
  email: string;
  contact: string;
}

export interface UserInfo {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  agency?: Agency;
}

export interface AdditionalService {
  id: string;
  title: string;
  description: string;
}

export interface Reservation {
  id: string;
  debut: string;
  fin: string;
  description: string;
  price: number;
  status: string;
  userInfo: UserInfo;
  additionnal_service: AdditionalService[];
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}


export interface ReservationFilters {
  search: string;
  status: string;
  dateRange: {
    start: string;
    end: string;
  };
}