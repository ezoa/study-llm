import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class AgencyDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  nom: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiPropertyOptional()
  @Expose()
  @Type(() => Date)
  date_creation?: Date;

  @ApiPropertyOptional()
  @Expose()
  logo?: string;

  @ApiPropertyOptional()
  @Expose()
  adresse?: string;

  @ApiPropertyOptional()
  @Expose()
  banniere?: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  phone: string;

  @ApiProperty()
  @Expose()
  enable: boolean;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}

export class AgencyLightDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  nom: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiPropertyOptional()
  @Expose()
  logo?: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  phone: string;
}