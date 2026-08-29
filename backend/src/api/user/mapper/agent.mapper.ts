import { instanceToPlain, plainToClass } from 'class-transformer';
import { AgentEntity } from '../model/agent.model';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { AgentDto } from '../dto/response/agent.dto';

export class AgentMapper {
  static toDto(data: AgentEntity): any {
    const item = JSON.parse(JSON.stringify(data));
    return plainToClass(AgentDto, item);
  }

  static toEntity(data : Partial<CreateAgentDto>) : AgentEntity {
    const item = instanceToPlain(data);
    return plainToClass(AgentEntity, item);
}               
} 