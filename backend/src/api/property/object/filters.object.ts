export class PropertySearchObject {
    prixMin?: number;
    prixMax?: number;
    surfaceMin?: number;
    surfaceMax?: number;
    bedroom?: number;
    bath?: number;
    type?: string;
    listingType?: string;
    status?: string;
    city?: string;
    furnished?: boolean;
    page: number;
    limit: number;
    sortBy?: string;
    sortOrder: 'asc' | 'desc';
}





export class VisitSearchObject {
    date?: Date;
    status?: string;
    page: number;
    limit: number;
    sortBy?: string;
    sortOrder: 'asc' | 'desc';
}





export class ReservationSearchObject {

    debut?: Date;
    fin?: Date;
    status?: string;
    property?: string;
    page: number;
    limit: number;
    user: string;
    userIsVisitor?: boolean 
    sortBy?: string;
    sortOrder: 'asc' | 'desc';
}