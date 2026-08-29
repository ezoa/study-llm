export const endpoints = {
    // Endpoints existants
    USERS: "/users",
    AGENTS: "/agents",
    USERS_LIST: "/users/list",
    ADMIN_CREATE_CLIENT: "/users/client",
    ADMIN_CREATE_AGENT: "/users/agent",
    AGENT_REGISTRATION: "/agent/registration/register",

    // Nouveaux endpoints d'authentification
    VISITEURS_AUTH: "/api/v1/visiteurs/auth",
    AGENTS_AUTH: "/api/v1/agents/auth",
    
    // Endpoints d'authentification existants
    CHECK_OTP: "/auth/check-otp",
    LOGIN: "/auth/login",
    ADMIN_LOGIN: "/auth/admin/login",

    // Endpoints d'agence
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

    // Endpoints existants
    OFFERS: "/offers",
    OFFER_TYPES: "/offer-types",
    PROPERTIES: "/properties",
    PROPERTIES_GROUPS: "/properties/resume",
    PROPERTIES_CHECKING: "/properties/check-right",
    MY_PROPERTIES: "/properties/self",
    PROPERTIES_FAVORITES: (id: string) => `/properties/favorite/${id}`,
    PROPERTIES_TYPES: "/types",
    COMMODITE: "/amneties",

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

    PROPERTY_PROJECTS: "/property-projects",

    // Nouveaux endpoints pour les propriétés et publications
    PROPERTIES_API: "/api/v1/properties",
    PROJECTS_API: "/api/v1/projects",
    PUBLICATIONS_API: "/api/v1/publications",
    
    // Endpoints pour les commentaires et favoris
    PUBLICATION_COMMENTS: (publicationId: string) => `/api/v1/publications/${publicationId}/comments`,
    PUBLICATION_FAVORITES: (publicationId: string) => `/api/v1/publications/${publicationId}/favorites`,
    
    // Endpoints pour les commodités
    COMMODITIES_API: "/api/v1/commodities",
    
    // Endpoints pour les zones
    ZONE: "/zones"
}