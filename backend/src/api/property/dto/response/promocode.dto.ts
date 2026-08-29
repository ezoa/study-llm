import { Expose, Type } from "class-transformer";

export class PromoCodeDto {
    @Expose()
    id: string;
  
    @Expose()
    code: string;
  
    @Expose()
    description: string;
  
    @Expose()
    enable: boolean;
  
    @Expose()
    @Type(() => Date)
    validity: Date;
  
    @Expose()
    @Type(() => Date)
    createdAt: Date;
  
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
}
