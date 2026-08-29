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