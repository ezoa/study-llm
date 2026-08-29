import { IsString, IsNotEmpty, IsBoolean, IsDate } from "class-validator";

export class CreatePromoCodeDto {
    @IsString()
    @IsNotEmpty()
    code: string;
  
    @IsString()
    description?: string;

    @IsBoolean()
    enable?: boolean;

    @IsDate()
    @IsNotEmpty()
    validity: Date;
}
