import { Expose, Type } from "class-transformer";

export class PropertyAmnetyDto {
    @Expose()
    id: string;
  
    @Expose()
    nom: string;
  
    @Expose()
    description: string;
  
    @Expose()
    enable: boolean;
  
    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  