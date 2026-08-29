export const endpoints = {
    USERS: "/users",
    AGENTS: "/agents",
    USERS_LIST: "/users/list",
    ADMIN_CREATE_CLIENT: "/users/client",
    ADMIN_CREATE_AGENT: "/users/agent",
    AGENT_REGISTRATION: "/agent/registration/register",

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

    // Agent agency membership endpoints
    AGENT_REQUEST_JOIN: (agentId: string) => `/agents/${agentId}/request-join-agency`,
    AGENCY_PENDING_REQUESTS: (agencyId: string) => `/agents/agency/${agencyId}/pending-requests`,
    AGENCY_RESPOND_REQUEST: (agencyId: string) => `/agents/agency/${agencyId}/respond-request`,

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
    
    
    
    LIEU_AUTOCOMPLETE: (word: string) => `/zones/autocomplete?q=${encodeURIComponent(word)}`,
    LIEU_SELECT: (id: string) => `/zones/${encodeURIComponent(id)}`,
    TRAJET: "/trajets",
    TRAJET_DETAIL: "/trajets/get",
    TRAJET_SEARCH: "/trajets/search",
    TRAJET_NEW: "/trajets/creation",
    RESERVATION_NEW: "/reservations",

    PROPERTY_PROJECTS: "/property-projects"
}