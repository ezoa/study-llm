import { instanceToPlain, plainToClass } from "class-transformer";
import { ProjectEntity } from "../model/project.model";
import { ProjectDto, ProjectLightDto } from "../dto/response/project.dto";
import { CreateProjectDto } from "../dto/request/create-project.dto";

export class ProjectMapper {
    
    static toDto(data: ProjectEntity): ProjectDto {
        const item = JSON.parse(JSON.stringify(data));
        return plainToClass(ProjectDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toLightDto(data: ProjectEntity): ProjectLightDto {
        const item = JSON.parse(JSON.stringify(data));
        // Ajouter le compte des items
        if (data.items) {
            item.itemsCount = Array.isArray(data.items) ? data.items.length : 0;
        }
        return plainToClass(ProjectLightDto, item, {
            excludeExtraneousValues: true
        });
    }

    static toEntity(data: Partial<CreateProjectDto>): ProjectEntity {
        const item = instanceToPlain(data);
        return plainToClass(ProjectEntity, item);
    }

    static toDtoArray(data: ProjectEntity[]): ProjectDto[] {
        return data.map(item => this.toDto(item));
    }

    static toLightDtoArray(data: ProjectEntity[]): ProjectLightDto[] {
        return data.map(item => this.toLightDto(item));
    }
}
