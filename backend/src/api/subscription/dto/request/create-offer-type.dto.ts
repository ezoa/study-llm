import { IsString, IsNotEmpty, IsOptional, IsNumber, IsBoolean } from "class-validator";

export class CreateOfferTypeDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsNumber()
    discountPercent?: number;

    @IsOptional()
    @IsNumber()
    monthAggregate?: number;

    @IsOptional()
    @IsBoolean()
    enable?: boolean;
}