import { Expose, Type, Transform } from "class-transformer";

export class PropertyAmnetyDto {
    @Expose()
    id: string;
  
    @Expose()
    title: string;
  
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
  