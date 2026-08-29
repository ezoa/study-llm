import { instanceToPlain, plainToClass } from "class-transformer";
import { AgentEntity } from "../model/agent.model";
import { AgentDto, AgentLightDto } from "../dto/response/agent.dto";
import { CreateAgentDto } from "../dto/request/create-agent.dto";

export class AgentMapper {
    
    static toDto(data: AgentEntity): AgentDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(AgentDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toLightDto(data: AgentEntity): AgentLightDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(AgentLightDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toEntity(data: Partial<CreateAgentDto>): AgentEntity {
        const item = instanceToPlain(data);
        return plainToClass(AgentEntity, item);
    }

    static toDtoArray(data: AgentEntity[]): AgentDto[] {
        return data.map(item => this.toDto(item));
    }

    static toLightDtoArray(data: AgentEntity[]): AgentLightDto[] {
        return data.map(item => this.toLightDto(item));
    }
}