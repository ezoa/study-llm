export const endpoints = {
    USERS: "/users",
    USERS_LIST: "/users/list",
    ADMIN_CREATE_CLIENT: "/users/client",
    ADMIN_CREATE_AGENT: "/users/agent",

    CHECK_OTP: "/auth/check-otp",
    LOGIN: "/auth/login",
    ADMIN_LOGIN: "/auth/admin/login",

    AGENCY_ADHESION: "/agencies/adhesion",
    AGENCY: "/agencies",
    AGENCY_ADMIN_CREATE: "/agencies/promotion",
    AGENCY_UPDATE_STATUS: (path: string , id: string) => `/agencies/${path}/${id}`,
    MY_AGENCY: "/agencies/self",
    AGENCY_USERS: `/agencies/users`,
    AGENCY_PROJECTS: `/agency-projects`,


    ADMINS: "admins",

    OFFERS: "/offers",
    OFFER_TYPES: "/offer-types",
    PROPERTIES: "/properties",
    PROPERTIES_GROUPS: "/properties/resume",
    PROPERTIES_CHECKING: "/properties/check-right",
    MY_PROPERTIES: "/properties/self",
    PROPERTIES_FAVORITES: (id: string) => `/properties/favorite/${id}`,
    PROPERTIES_TYPES: "/types",
    COMMODITE: "/features",

    COMMENT: "/comments",


    VISITE: "/visites",
    ADMIN_LIST_VISITE: "/visites/admin",
    
    RESERVATION: "/reservations",
    
    VEHICULE_MARQUES: "/vehicules/marques",

    RECHERCHE_FORM: "/trajet/recherche/form",
    RECHERCHE_LIST: "/trajet/recherche",
    USER_ADD_VEHICULE: "/me/vehicule/ajouter",
    
    
    
    LIEU_AUTOCOMPLETE: (word: string) => `https://nominatim.openstreetmap.org/search?q=${word}&format=json&polygon=1&adressDetail=1&countrycodes=ci`,
    LIEU_SELECT: "/zones/detail",
    TRAJET: "/trajets",
    TRAJET_DETAIL: "/trajets/get",
    TRAJET_SEARCH: "/trajets/search",
    TRAJET_NEW: "/trajets/creation",
    RESERVATION_NEW: "/reservations",

    PROPERTY_PROJECTS: "/property-projects"
}