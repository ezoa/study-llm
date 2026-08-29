import { instanceToPlain, plainToClass } from "class-transformer";
import { ProjectItemEntity } from "../model/project-item.model";
import { ProjectItemDto, ProjectItemLightDto } from "../dto/response/project-item.dto";
import { CreateProjectItemDto } from "../dto/request/create-project-item.dto";

export class ProjectItemMapper {
    
    static toDto(data: ProjectItemEntity): ProjectItemDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(ProjectItemDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toLightDto(data: ProjectItemEntity): ProjectItemLightDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(ProjectItemLightDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toEntity(data: Partial<CreateProjectItemDto>): ProjectItemEntity {
        const item = instanceToPlain(data);
        return plainToClass(ProjectItemEntity, item);
    }

    static toDtoArray(data: ProjectItemEntity[]): ProjectItemDto[] {
        return data.map(item => this.toDto(item));
    }

    static toLightDtoArray(data: ProjectItemEntity[]): ProjectItemLightDto[] {
        return data.map(item => this.toLightDto(item));
    }
}
