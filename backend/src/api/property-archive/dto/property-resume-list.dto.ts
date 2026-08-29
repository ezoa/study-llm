
import { Expose, Type, Transform } from "class-transformer";

export class PropertyResumeListDto {
    @Expose()
    type: string;
  
    @Expose()
    data: any[];

    @Expose()
    id: string
  }
  