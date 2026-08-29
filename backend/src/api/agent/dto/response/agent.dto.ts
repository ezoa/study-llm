import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { AgencyDto } from "./agency.dto";

export class AgentDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  nom: string;

  @ApiProperty()
  @Expose()
  prenom: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  phone: string;

  @ApiPropertyOptional({ type: AgencyDto })
  @Expose()
  @Type(() => AgencyDto)
  agency?: AgencyDto;

  @ApiProperty()
  @Expose()
  enable: boolean;

  @ApiProperty()
  @Expose()
  is_admin: boolean;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}

export class AgentLightDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  nom: string;

  @ApiProperty()
  @Expose()
  prenom: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  phone: string;

  @ApiProperty()
  @Expose()
  is_admin: boolean;
}