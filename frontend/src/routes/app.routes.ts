export const APP_ROUTES = {
    AGENT_DASHBOARD: "/espaces/agent",
    AGENT_PROPRIETES: "/espaces/agent/proprietes",
    AGENT_PROPRIETES_NEW: "/espaces/agent/proprietes/new",
    AGENT_PROPRIETES_EDIT: (id: string) => `/espaces/agent/proprietes/${id}`,
    AGENT_PROPRIETES_DETAIL: (id: string) => `/espaces/agent/proprietes/${id}/detail`,
    AGENT_PROPRIETES_DELETE: (id: string) => `/espaces/agent/proprietes/${id}/delete`,
}