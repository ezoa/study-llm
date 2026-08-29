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
        base: '/location',
        find: (name: any) =>  `/location/search/${name}`,
        single: (id: any) => `/location/${id}`,
    },
    type_lieux: {
        base: '/location-types',
        single: (id: any) => `/location-types/${id}`,
    },
    categoriePatient: {
        base: '/categorie-patient',
        single: (id: any) => `/categorie-patient/${id}`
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
