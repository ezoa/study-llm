export interface IAgence {
    id?: string | null;
    title?: string;
    description?: string;
    contact?: string;
    email?: string;
    isActive?: boolean;

    enable?: boolean;
    establismentDate?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}
