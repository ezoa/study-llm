import { Expose, Type, Transform } from "class-transformer";

export class PropertyTypeDto {
    @Expose()
    id: string;
  
    @Expose()
    title: string;
  
    @Expose()
    description: string;
  
    @Expose()
    enable: boolean;

    @Expose()
    forrent: boolean;

    @Expose()
    isresidence: boolean;

    
    @Expose()
    displaySurfaceOnMiniature: boolean;

    @Expose()
    icon: string;

  
    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
  }
  