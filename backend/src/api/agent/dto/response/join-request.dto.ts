import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { JoinRequestStatus } from "../../model/join-request.model";
import { AgentLightDto } from "./agent.dto";
import { AgencyLightDto } from "./agency.dto";

export class JoinRequestDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty({ type: AgentLightDto })
  @Expose()
  @Type(() => AgentLightDto)
  agent: AgentLightDto;

  @ApiProperty({ type: AgencyLightDto })
  @Expose()
  @Type(() => AgencyLightDto)
  agency: AgencyLightDto;

  @ApiProperty({ enum: JoinRequestStatus })
  @Expose()
  status: JoinRequestStatus;

  @ApiPropertyOptional()
  @Expose()
  message?: string;

  @ApiPropertyOptional()
  @Expose()
  response_message?: string;

  @ApiPropertyOptional({ type: AgentLightDto })
  @Expose()
  @Type(() => AgentLightDto)
  processed_by?: AgentLightDto;

  @ApiPropertyOptional()
  @Expose()
  @Type(() => Date)
  processed_at?: Date;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}

export class JoinRequestLightDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty({ type: AgentLightDto })
  @Expose()
  @Type(() => AgentLightDto)
  agent: AgentLightDto;

  @ApiProperty({ type: AgencyLightDto })
  @Expose()
  @Type(() => AgencyLightDto)
  agency: AgencyLightDto;

  @ApiProperty({ enum: JoinRequestStatus })
  @Expose()
  status: JoinRequestStatus;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  createdAt: Date;
}
