import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { ProjectItemDto, ProjectItemLightDto } from "./project-item.dto";

export class ProjectDto {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    nom: string;

    @ApiProperty()
    @Expose()
    description: string;

    @ApiProperty()
    @Expose()
    enable: boolean;

    @ApiProperty({ type: [String] })
    @Expose()
    photos: string[];

    @ApiProperty({ type: [ProjectItemDto] })
    @Expose()
    @Type(() => ProjectItemDto)
    items: ProjectItemDto[];

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    createdAt: Date;

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
}

export class ProjectLightDto {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiProperty()
    @Expose()
    nom: string;

    @ApiProperty()
    @Expose()
    description: string;

    @ApiProperty({ type: [String] })
    @Expose()
    photos: string[];

    @ApiPropertyOptional()
    @Expose()
    itemsCount?: number; // Nombre d'items dans le projet

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    createdAt: Date;
}
