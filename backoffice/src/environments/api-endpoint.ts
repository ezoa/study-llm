export const ApiEndpoints = {
    auth: {
        login: '/auth/admin/login',
        register: '/auth/register',
        logout: '/admin/auth/logout',
    },
    admins: {
        base: '/admins',
        single: (id: any) => `/admins/${id}`,
    },
    clients: {
        base: '/users',
        single: (id: any) => `/users/${id}`,
    },
    agence: {
        base: '/agencies',
        single: (id: any) => `/agencies/${id}`,
        activate: (id: any) => `/agencies/activate/${id}`,
        deactivate: (id: any) => `/agencies/deactivate/${id}`,
    },
    roleAdmin: {
        base: '/admins/roles',
        permissions: '/admin/role/permissions',
        single: (id: any) => `/admins/roles/${id}`,
    },
    proprietes: {
        base: '/properties',
        single: (id: any) => `/properties/${id}`,
    },
    commodite: {
        base: '/amneties',
        single: (id: any) => `/amneties/${id}`,
    },
    type_propriete: {
        base: '/types',
        single: (id: any) => `/types/${id}`,
    },
    caracteristique: {
        base: '/features',
        single: (id: any) => `/features/${id}`,
    },
    lieux: {
        search: (name: any) =>  `https://nominatim.openstreetmap.org/search?q=${name}&format=json&polygon=1&adressDetail=1`,
        reverse: (lat: number, lng: number) =>  `https://nominatim.openstreetmap.org/reverse?lat=${lat}&format=json&lon=${lng}`,
        single: (id: any) => `/location/${id}`,
    },
    creneaux: {
        base: '/creneaux',
        single: (id: any) => `/creneaux/${id}`
    },
    package: {
        base: '/packages',
        single: (id: any) => `/packages/${id}`
    },


    users: {
        base: '/users',
        profile: (userId: string) => `/users/${userId}`,
    },
};
