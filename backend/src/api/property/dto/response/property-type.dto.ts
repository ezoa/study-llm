import { Expose, Type } from "class-transformer";

export class PropertyTypeDto {
    @Expose()
    id: string;
  
    @Expose()
    nom: string;
  
    @Expose()
    description: string;
  
    @Expose()
    enable: boolean;

    @Expose()
    restricted_fields: string[];

    @Expose()
    required_fields: string[];
  
    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  