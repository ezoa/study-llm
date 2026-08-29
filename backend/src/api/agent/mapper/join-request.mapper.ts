import { instanceToPlain, plainToClass } from "class-transformer";
import { JoinRequestEntity } from "../model/join-request.model";
import { JoinRequestDto, JoinRequestLightDto } from "../dto/response/join-request.dto";
import { CreateJoinRequestDto } from "../dto/request/create-join-request.dto";

export class JoinRequestMapper {
    
    static toDto(data: JoinRequestEntity): JoinRequestDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(JoinRequestDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toLightDto(data: JoinRequestEntity): JoinRequestLightDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(JoinRequestLightDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toEntity(data: Partial<CreateJoinRequestDto>): JoinRequestEntity {
        const item = instanceToPlain(data);
        return plainToClass(JoinRequestEntity, item);
    }

    static toDtoArray(data: JoinRequestEntity[]): JoinRequestDto[] {
        return data.map(item => this.toDto(item));
    }

    static toLightDtoArray(data: JoinRequestEntity[]): JoinRequestLightDto[] {
        return data.map(item => this.toLightDto(item));
    }
}
