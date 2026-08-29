'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { IAgentDto } from "@/types/user";

export async function fetchAgents() {
  console.log("Attempting to fetch agents for :", endpoints.AGENTS);
  try {
    const result = await http.get(endpoints.AGENTS);
    return await getSuccessApi<IAgentDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function createAgent(agent: Partial<IAgentDto>) {
  try {
    const result = await http.post(endpoints.AGENTS, agent);
    return await getSuccessApi<IAgentDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function updateAgent(id: string, agent: Partial<IAgentDto>) {
  try {
    const result = await http.put(`${endpoints.AGENTS}/${id}`, agent);
    return await getSuccessApi<IAgentDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function updateAgentType(id: string, userType: 'AGENT' | 'ADMIN_AGENCY') {
  try {
    const result = await http.put(`${endpoints.AGENTS}/${id}/type`, { userType });
    return await getSuccessApi<IAgentDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function deleteAgent(id: string) {
  try {
    const result = await http.delete(`${endpoints.AGENTS}/${id}`);
    return await getSuccessApi(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

// Agency membership management functions
export async function requestJoinAgency(agentId: string, agencyId: string) {
  try {
    const result = await http.post(endpoints.AGENT_REQUEST_JOIN(agentId), { agencyId });
    return await getSuccessApi<IAgentDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getPendingJoinRequests(agencyId: string) {
  try {
    const result = await http.get(endpoints.AGENCY_PENDING_REQUESTS(agencyId));
    return await getSuccessApi<IAgentDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function respondToJoinRequest(agencyId: string, agentId: string, accept: boolean) {
  try {
    const result = await http.put(endpoints.AGENCY_RESPOND_REQUEST(agencyId), { 
      agentId, 
      accept 
    });
    return await getSuccessApi<IAgentDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
} 