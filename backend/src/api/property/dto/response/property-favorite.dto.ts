import { Expose, Type, Transform } from "class-transformer";

export class PropertyFavoriteDto {
    @Expose()
    id: string;
  
    @Expose()
    user: string;
  
    @Expose()
    properties: string[];
  
    @Expose()
    enable: boolean;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  