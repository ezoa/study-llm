import { AgencyDto } from "./agency.dto";

export class AgencyProjectDto {
    id: string;
    title: string;
    description?: string;
    agency?: AgencyDto;
    images: string[];
    thumbnails: string[];
    createdAt: Date;
    updatedAt: Date;
  }
  