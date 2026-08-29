export const ROUTER = {
    HOME : "/",
    INSCRIPTION : "/inscription",
    FORGOT_PASSWORD : "/forgot-password",
    RESET_PASSWORD : "/reset-password",
    CONNEXION : "/connexion",
    OTP_CONFIRM : "/confirm",
    INSCRIPTION_FINISH : "/inscription-complete",
    PACK : "/packs",


    HOUSE_DETAIL: (id:string) => `/house/${id}/detail`,
    HOUSE_COMMENTAIRE: (id:string) => `/house/${id}/commentaires`,
    HOUSE_RESERVATION: (id:string) => `/house/${id}/reservation`,
    HOUSE_VISITE: (id:string) => `/house/${id}/visite`,


    AGENCY_DETAIL: (id:string) => `/agence/${id}`,
    AGENCY_MEMBERS: (id:string) => `/agence/${id}/members`,
    AGENCY_PROJECT: (id:string, idproject:string) => `/agence/${id}/project/${idproject}`,
    

    USER_HOME: `/u`,
    USER_PROFIL: `/u/profil`,
    USER_PROPRIETE: `/u/propriete`,
    USER_AGENCY: `/u/agence`,
    USER_AGENCY_CREATE: `/u/agence/creation`,
    USER_CREATE_PROPRIETE: `/u/propriete/ajouter`,
    USER_RESERVATION: `/u/reservation`,
    USER_VISITES: `/u/visits`,


    DASHBOARD_HOME: `/dashboard`,
    DASHBOARD_PROFIL: `/dashboard/profil`,
    DASHBOARD_PROPRIETE: `/dashboard/propriete`,
    DASHBOARD_PROPRIETE_TYPE: `/dashboard/type-propriete`,
    DASHBOARD_COMMODITE: `/dashboard/commodite`,
    DASHBOARD_AGENCE: `/dashboard/agence`,
    DASHBOARD_ADMIN: `/dashboard/admin`,
    DASHBOARD_OWNER: `/dashboard/owner`,
};