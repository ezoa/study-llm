export const endpoints = {
    USERS: "/users",
    CHECK_OTP: "/auth/check-otp",
    LOGIN: "/auth/login",
    AGENCY_ADHESION: "/agencies/adhesion",
    AGENCY: "/agencies",
    MY_AGENCY: "/agencies/self",
    AGENCY_USERS: `/agencies/users`,
    AGENCY_PROJECTS: `/agency-projects`,



    OFFERS: "/offers",
    OFFER_TYPES: "/offer-types",
    PROPERTIES: "/properties",
    PROPERTIES_CHECKING: "/properties/check-right",
    MY_PROPERTIES: "/properties/self",
    PROPERTIES_TYPES: "/types",
    COMMODITE: "/features",


    VISITE: "/visites",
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
    RESERVATION_NEW: "/reservations"
}