import { IsString, IsNotEmpty, IsBoolean } from 'class-validator';

export class RespondJoinRequestDto {
  @IsString()
  @IsNotEmpty()
  readonly agentId: string;

  @IsBoolean()
  @IsNotEmpty()
  readonly accept: boolean;
} 