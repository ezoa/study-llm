


export interface IPropertyDto {

    id: string;

    title: string;

    description: string;

    propertyType: IPropertyType;

    listingType: ListingType;

    status: PropertyStatus;

    price: number;

    rentalPrice?: number;

    squareFootage: number;

    bedrooms: number;

    bathrooms: number;

    halfBaths: number;

    yearBuilt: number;

    floors: number;

    parkingSpaces?: number;

    furnishingStatus: FurnishingStatus;

    address: string;

    city: any;

    state: string;

    location: {
        latitude: any;
        longitude: number;
    };

    images: string[];

    virtualTour?: string;

    isPetFriendly: boolean;

    isSmokingAllowed: boolean;

    rating: number;

    isActive: boolean;
    amneties: IPropertyAmnetyDto[];
    isFeatured: boolean;

    createdAt: Date;

    updatedAt: Date;
}



export enum FurnishingStatus {
    FURNISHED = 'furnished',
    SEMI_FURNISHED = 'semi_furnished',
    UNFURNISHED = 'unfurnished'
}



export enum ListingType {
    RENT = 'rent',
    SALE = 'sale',
    BOTH = 'both'
}



export enum PropertyStatus {
    AVAILABLE = 'available',
    UNDER_CONTRACT = 'under_contract',
    SOLD = 'sold',
    RENTED = 'rented',
    OFF_MARKET = 'off_market',
    MAINTENANCE = 'maintenance'
}




export interface IPropertyFeatureDto {

    id?: string;
    title?: string;
    description?: string;
    enable?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}




export interface IPropertyAmnetyDto {

    id?: string;
    title?: string;
    description?: string;
    enable?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}



export interface IPropertyType {

    id?: string;
    title?: string;
    description?: string;
    enable?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
