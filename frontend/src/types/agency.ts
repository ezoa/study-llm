export interface IAgency {
    id?: string;
    title: string;
    description?: string;
    email?: string;
    contact?: string;
    logo?: string;
    baniere?: string;
    isActive?: boolean;
    enable?: boolean;
    address?: string;
    establismentDate?: number;
    agencyType?: 'AGENCY' | 'PROMOTION' | 'EXISTING';
    promotionCompany?: string;
    createdAt?: Date;
    updatedAt?: Date;
  }
  



  export interface ICreateAgency {
    id?: string;
    title: string;
    description?: string;
    email?: string;
    contact?: string;
    address?: string;
    isActive?: boolean;
    establismentDate?: number;
    agencyType?: 'AGENCY' | 'PROMOTION' | 'EXISTING';
    promotionCompany?: string;
  }
  


  
  export interface IAgencyCreationParamsPage {
    mode: "creation" | "register";
    
  }
  



  

  