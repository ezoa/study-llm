'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { IProjectDto, ICreateProjectDto } from "@/types/property";

export async function createProject(project: ICreateProjectDto) {
  console.log("Attempting to create project with data:", JSON.stringify(project, null, 2));
  try {
    const result = await http.post(endpoints.PROJECTS_API, project);
    return await getSuccessApi<IProjectDto>(result);
  } catch (error) {
    console.log("Project creation error:", error);
    return await getErrorApi(error);
  }
}

export async function getProjects() {
  console.log("Attempting to fetch projects");
  try {
    const result = await http.get(endpoints.PROJECTS_API);
    return await getSuccessApi<IProjectDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getProject(id: string) {
  console.log("Attempting to fetch project:", id);
  try {
    const result = await http.get(`${endpoints.PROJECTS_API}/${id}`);
    return await getSuccessApi<IProjectDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function updateProject(id: string, project: Partial<ICreateProjectDto>) {
  console.log("Attempting to update project:", id);
  try {
    const result = await http.put(`${endpoints.PROJECTS_API}/${id}`, project);
    return await getSuccessApi<IProjectDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function deleteProject(id: string) {
  console.log("Attempting to delete project:", id);
  try {
    const result = await http.delete(`${endpoints.PROJECTS_API}/${id}`);
    return await getSuccessApi(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}
