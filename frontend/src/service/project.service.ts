import { PropertyProjectDto } from '@/types/property-project.dto';
import http, { getErrorApi, getSuccessApi } from '@/lib/api/http';
import { endpoints } from '@/lib/api/endpoints';

export async function getAllProjects(): Promise<PropertyProjectDto[]> {
  try {
    const result = await http.get(endpoints.PROPERTY_PROJECTS);
    const apiRes = await getSuccessApi<PropertyProjectDto[]>(result);
    return apiRes.data || [];
  } catch (error) {
    return [];
  }
}

export async function getProjectById(id: string): Promise<PropertyProjectDto | null> {
  try {
    const result = await http.get(`${endpoints.PROPERTY_PROJECTS}/${id}`);
    const apiRes = await getSuccessApi<PropertyProjectDto>(result);
    return apiRes.data || null;
  } catch (error) {
    return null;
  }
}

export async function createProject(data: Partial<PropertyProjectDto>): Promise<PropertyProjectDto | null> {
  try {
    const result = await http.post(endpoints.PROPERTY_PROJECTS, data);
    const apiRes = await getSuccessApi<PropertyProjectDto>(result);
    return apiRes.data || null;
  } catch (error) {
    return null;
  }
}

export async function updateProject(id: string, data: Partial<PropertyProjectDto>): Promise<PropertyProjectDto | null> {
  try {
    const result = await http.put(`${endpoints.PROPERTY_PROJECTS}/${id}`, data);
    const apiRes = await getSuccessApi<PropertyProjectDto>(result);
    return apiRes.data || null;
  } catch (error) {
    return null;
  }
}

export async function deleteProject(id: string): Promise<PropertyProjectDto | null> {
  try {
    const result = await http.delete(`${endpoints.PROPERTY_PROJECTS}/${id}`);
    const apiRes = await getSuccessApi<PropertyProjectDto>(result);
    return apiRes.data || null;
  } catch (error) {
    return null;
  }
} 