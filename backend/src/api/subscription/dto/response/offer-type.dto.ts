import { Expose, Type, Transform } from "class-transformer";

export class OfferTypeDto {
    @Expose()
    id: string;

    @Expose()
    title: string;

    @Expose()
    discountPercent: number;

    @Expose()
    monthAggregate: number;

    @Expose()
    enable: boolean;

    @Expose()
    @Type(() => Date)
    createdAt: Date;

    @Expose()
    @Type(() => Date)
    updatedAt: Date;
}