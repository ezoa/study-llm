import { IAgency } from "./agency";
import { Lieu } from "./lieu";
import { ReservationDto } from "./reservation";
import { IUserDto, IAgentDto } from "./user";
import { VisiteDto } from "./visite";

export interface Property {
	id: string;
	title: string;
	propertyType: Partial<IPropertyTypeDto>;
	description: string;
	address: Lieu;
	addressDetail: string;
	coordinates?: LocationObject;
	price: number;
	rentalMode?: string;
	forrent: number;
	floors: number;
	squareFootage: number;
	saloon: number;
	bedrooms: number;
	residency: boolean;
	bathrooms: number;
	parkingSpaces: number;
	maxPeople? : number;
	isFavorite: boolean;
	isDisplayed: boolean;
	yearBuilt: string;
	contents?: string[];
	images: string[];
	thumbnails? : string[];
	enable: boolean;
	rating: number;
	createdAt: string;
	updatedAt: string;
	status: string;
	vues: number;

	// Updated properties - agent and agency instead of owner
	agent?: IAgentDto;
	agency?: IAgency;
	comments?: any[]
	visites: VisiteDto[];
	reservations: ReservationDto[];
  }

  export interface LocationObject {
    latitude: number;
    longitude: number;
}





export interface ICommentDto  {
	id?: string;
    message?: string;
    enable?: boolean;
	rating ?: number;
	property?: Property;
	userInfo ?: IUserDto
    createdAt?: Date;
    updatedAt?: Date;
}


export interface ICreateCommentDto  {
	propertyId?: string;
    message?: string;
}

  export interface ICreateProperty {
	title: string;
	propertyType: Partial<IPropertyTypeDto>;
	description?: string;
	address?: Partial<Lieu>;
	coordinates?: LocationObject;
	addressDetail?: string;
	price: number;
	rentalMode?: string;
	floors?: number;
	squareFootage?: number;
	saloon?: number;
	bedrooms?: number;
	bathrooms?: number;
	parkingSpaces?: number;
	maxPeople? : number;
	yearBuilt?: number;
	features?: string[];
	contents?: string[];
	agent?: string;
	agency?: string;
	
  }



  export interface IPropertyResumeDto {
    type: string;
	id: string;
    data: Property[];
}
  
  
export interface IPropertyTypeDto {
    id: string;
    title: string;
    enable: boolean;
	forrent?: boolean;
	icon?: string;
	displaySurfaceOnMiniature: boolean;
	isresidence? : boolean
    createdAt: Date;
    updatedAt: Date;
}
  


  
export interface ICreatePropertyTypeDto {
    title: string;
	forrent?: boolean;
}
  
export interface IPropertySearchDto {
    prixMin?: number;
    prixMax?: number;
    bedroom?: number;
    bath?: number;
    type?: string;
    
	surfaceMin?: number;
    surfaceMax?: number;
    listingType?: string;
    status?: string;
    city?: string;
    priceRange? : number[]
    page: number;
    limit: number;
    sortBy?: string;
    //sortOrder: 'asc' | 'desc';
}