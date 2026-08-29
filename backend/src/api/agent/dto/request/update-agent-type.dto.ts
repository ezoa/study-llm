import { IsEnum, IsNotEmpty } from 'class-validator';
import { AgentType } from '../../object/user-type.enum';

export class UpdateAgentTypeDto {
  @IsEnum(AgentType)
  @IsNotEmpty()
  readonly userType: AgentType;
} 