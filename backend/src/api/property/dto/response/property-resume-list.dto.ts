
import { Expose, Type, Transform } from "class-transformer";
import { PropertyDto } from "./property.dto";

export class PropertyResumeListDto {
    @Expose()
    type: string;
  
    @Expose()
    data: PropertyDto[];

    @Expose()
    id: string
  }
  