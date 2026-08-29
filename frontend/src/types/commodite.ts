

  
export interface ICommoditeDto {
    id: string;
    nom: string;
    description: string;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
}
  

  
export interface ICreateCommoditeDto {
    nom: string;
    description: string;
}
  