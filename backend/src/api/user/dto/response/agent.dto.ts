import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Exclude } from "class-transformer";

export class AgentDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiPropertyOptional()
  email?: string;

  @ApiProperty()
  contact: string;

  @ApiProperty()
  enable: boolean;

  @ApiProperty()
  active: boolean;

  @ApiPropertyOptional()
  lastConnexion?: Date;

  @Exclude()
  refreshToken?: string;

  @ApiProperty()
  agency: string; // agency id

  @ApiProperty({ enum: ["AGENT", "ADMIN_AGENCY"] })
  userType: string; // AGENT or ADMIN_AGENCY

  @ApiProperty()
  isAdmin: boolean;

  @ApiPropertyOptional()
  createdAt?: Date;

  @ApiPropertyOptional()
  updatedAt?: Date;
} 