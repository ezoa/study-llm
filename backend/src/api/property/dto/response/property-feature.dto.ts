import { Expose, Type, Transform } from "class-transformer";

export class PropertyFeatureDto {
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
  