export const endpoints = {
    // Endpoints d'authentification
    VISITEURS_AUTH: "/api/v1/visiteurs/auth",
    AGENTS_AUTH: "/api/v1/agents/auth",
    
    // Endpoints d'authentification OTP
    AUTH_CHECK_OTP_API_V1: "/api/v1/auth/check-otp",
    AUTH_LOGIN_API_V1: "/api/v1/auth/login",
    AUTH_ADMIN_LOGIN_API_V1: "/api/v1/auth/admin/login",

    // Endpoints d'agence
    AGENCIES_API_V1: "/api/v1/agencies",
    AGENCY_SELF_API_V1: "/api/v1/agencies/self",
    AGENCY_USERS_API_V1: "/api/v1/agencies/users",
    AGENCY_PROJECTS_API_V1: "/api/v1/agency-projects",
    AGENCY_ADHESION_API_V1: "/api/v1/agencies/adhesion",
    AGENCY_PROMOTION_API_V1: "/api/v1/agencies/promotion",
    AGENCY_UPDATE_STATUS_API_V1: (path: string, id: string) => `/api/v1/agencies/${path}/${id}`,

    // Agent agency membership endpoints
    AGENT_REQUEST_JOIN_API_V1: (agentId: string) => `/api/v1/agents/${agentId}/request-join-agency`,
    AGENCY_PENDING_REQUESTS_API_V1: (agencyId: string) => `/api/v1/agents/agency/${agencyId}/pending-requests`,
    AGENCY_RESPOND_REQUEST_API_V1: (agencyId: string) => `/api/v1/agents/agency/${agencyId}/respond-request`,

    // Authentification et utilisateurs
    USERS_API_V1: "/api/v1/users",
    AGENTS_API_V1: "/api/v1/agents",
    ADMINS_API_V1: "/api/v1/admins",
    ADMIN_CREATE_CLIENT_API_V1: "/api/v1/users/client",
    ADMIN_CREATE_AGENT_API_V1: "/api/v1/users/agent",
    USERS_LIST_API_V1: "/api/v1/users/list",
    AGENT_REGISTRATION_API_V1: "/api/v1/agent/registration/register",

    // Offres et types
    OFFERS_API_V1: "/api/v1/offers",
    OFFER_TYPES_API_V1: "/api/v1/offer-types",

    // Propriétés
    PROPERTIES_API: "/api/v1/properties",
    PROPERTIES_SELF_API: "/api/v1/properties/self",
    PROPERTIES_FAVORITES_API_V1: (id: string) => `/api/v1/properties/favorite/${id}`,
    PROPERTIES_CHECK_RIGHT_API: "/api/v1/properties/check-right",
    PROPERTIES_RESUME_API: "/api/v1/properties/resume",
    PROPERTIES_TYPES: "/api/v1/types",
    COMMODITE: "/api/v1/amneties",

    // Commentaires
    COMMENTS_API_V1: "/api/v1/comments",

    // Visites
    VISITES_API_V1: "/api/v1/visites",
    VISITES_ADMIN_API_V1: "/api/v1/visites/admin",
    
    // Réservations
    RESERVATIONS_API_V1: "/api/v1/reservations",
    RESERVATION_NEW: "/api/v1/reservations",
    
    // Véhicules
    VEHICULES_MARQUES_API_V1: "/api/v1/vehicules/marques",
    USER_VEHICULE_ADD_API_V1: "/api/v1/me/vehicule/ajouter",

    // Trajets
    TRAJETS_API_V1: "/api/v1/trajets",
    TRAJETS_RECHERCHE_FORM_API_V1: "/api/v1/trajet/recherche/form",
    TRAJETS_RECHERCHE_LIST_API_V1: "/api/v1/trajet/recherche",
    TRAJET_DETAIL: "/api/v1/trajets/get",
    TRAJET_SEARCH: "/api/v1/trajets/search",
    TRAJET_NEW: "/api/v1/trajets/creation",
    
    // Zones et lieux
    ZONES_AUTOCOMPLETE_API_V1: (word: string) => `/api/v1/zones/autocomplete?q=${encodeURIComponent(word)}`,
    ZONES_SELECT_API_V1: (id: string) => `/api/v1/zones/${encodeURIComponent(id)}`,
    ZONE: "/api/v1/zones",

    // Projets de propriétés
    PROPERTY_PROJECTS: "/api/v1/property-projects",

    // Publications
    PUBLICATIONS_API: "/api/v1/publications",
    PUBLICATION_COMMENTS: (publicationId: string) => `/api/v1/publications/${publicationId}/comments`,
    PUBLICATION_FAVORITES: (publicationId: string) => `/api/v1/publications/${publicationId}/favorites`,
    
    // Commodités
    COMMODITIES_API: "/api/v1/commodities"
}