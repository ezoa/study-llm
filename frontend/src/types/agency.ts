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

    establismentDate?: number;
    createdAt?: Date;
    updatedAt?: Date;
  }
  



  export interface ICreateAgency {
    id?: string;
    title: string;
    description?: string;
    email?: string;
    contact?: string;
    isActive?: boolean;
    establismentDate?: number;
  }
  


  
  export interface IAgencyCreationParamsPage {
    mode: "creation" | "register";
    
  }
  



  

  