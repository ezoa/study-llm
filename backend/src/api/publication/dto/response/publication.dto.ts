import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { PublicationType, BillingMode } from "../../model/publication.model";
import { PropertySnapshotObject } from "../../object/property-snapshot.object";
import { ProjectSnapshotObject } from "../../object/project-snapshot.object";
import { AgentObject } from "../../object/agent.object";
import { AgencyObject } from "../../object/agency.object";

export class PublicationDto {
    @ApiProperty()
    @Expose()
    id: string;

    @ApiPropertyOptional({ type: PropertySnapshotObject })
    @Expose()
    @Type(() => PropertySnapshotObject)
    property?: PropertySnapshotObject;

    @ApiPropertyOptional({ type: ProjectSnapshotObject })
    @Expose()
    @Type(() => ProjectSnapshotObject)
    projetImmobilier?: ProjectSnapshotObject;

    @ApiProperty({ type: AgentObject })
    @Expose()
    @Type(() => AgentObject)
    agent: AgentObject;

    @ApiPropertyOptional({ type: AgencyObject })
    @Expose()
    @Type(() => AgencyObject)
    agency?: AgencyObject;

    @ApiProperty()
    @Expose()
    prix: number;

    @ApiProperty({ enum: BillingMode })
    @Expose()
    modeFacturation: BillingMode;

    @ApiProperty({ enum: PublicationType })
    @Expose()
    type: PublicationType;

    @ApiProperty()
    @Expose()
    enable: boolean;

    @ApiProperty()
    @Expose()
    nombreVues: number;

    @ApiProperty()
    @Expose()
    nombreFavoris: number;

    @ApiProperty()
    @Expose()
    nombreContacts: number;

    @ApiProperty()
    @Expose()
    featured: boolean;

    @ApiProperty()
    @Expose()
    priority: number;

    @ApiProperty({ type: [String] })
    @Expose()
    tags: string[];

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    createdAt: Date;

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    updatedAt: Date;
}

export class PublicationLightDto {
    @ApiProperty()
    @Expose()
    id: string;

    // Titre et description selon le type de contenu
    @ApiProperty()
    @Expose()
    titre: string; // Sera calculé depuis property.nom ou projetImmobilier.nom

    @ApiProperty()
    @Expose()
    description: string; // Sera calculé depuis property.description ou projetImmobilier.description

    @ApiProperty({ type: [String] })
    @Expose()
    thumbnails: string[]; // Sera calculé depuis property.thumbnails ou projetImmobilier.thumbnails

    @ApiProperty()
    @Expose()
    prix: number;

    @ApiProperty({ enum: BillingMode })
    @Expose()
    modeFacturation: BillingMode;

    @ApiProperty({ enum: PublicationType })
    @Expose()
    type: PublicationType;

    @ApiProperty({ type: AgentObject })
    @Expose()
    @Type(() => AgentObject)
    agent: AgentObject;

    @ApiPropertyOptional({ type: AgencyObject })
    @Expose()
    @Type(() => AgencyObject)
    agency?: AgencyObject;

    @ApiProperty()
    @Expose()
    nombreVues: number;

    @ApiProperty()
    @Expose()
    nombreFavoris: number;

    @ApiProperty()
    @Expose()
    featured: boolean;

    @ApiProperty()
    @Expose()
    @Type(() => Date)
    createdAt: Date;
}
