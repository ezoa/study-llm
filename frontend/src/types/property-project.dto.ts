export interface ProjectPropertyTypeDto {
  type: string;
  bedrooms: number;
  bathrooms: number;
}

export interface PropertyProjectDto {
  id: string;
  name: string;
  description?: string;
  address: any;
  images: string[];
  enable: boolean;
  createdAt: string | Date;
  updatedAt: string | Date;
  propertyTypes: ProjectPropertyTypeDto[];
} 