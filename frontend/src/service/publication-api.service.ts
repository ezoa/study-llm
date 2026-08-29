'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { IPublicationDto, ICreatePublicationDto, ICommentDto, ICreateCommentDto, IFavoriteDto, ICreateFavoriteDto } from "@/types/property";

export async function createPublication(publication: ICreatePublicationDto) {
  console.log("Attempting to create publication with data:", JSON.stringify(publication, null, 2));
  try {
    const result = await http.post(endpoints.PUBLICATIONS_API, publication);
    return await getSuccessApi<IPublicationDto>(result);
  } catch (error) {
    console.log("Publication creation error:", error);
    return await getErrorApi(error);
  }
}

export async function getPublications() {
  console.log("Attempting to fetch publications");
  try {
    const result = await http.get(endpoints.PUBLICATIONS_API);
    return await getSuccessApi<IPublicationDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getPublication(id: string) {
  console.log("Attempting to fetch publication:", id);
  try {
    const result = await http.get(`${endpoints.PUBLICATIONS_API}/${id}`);
    return await getSuccessApi<IPublicationDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function updatePublication(id: string, publication: Partial<ICreatePublicationDto>) {
  console.log("Attempting to update publication:", id);
  try {
    const result = await http.put(`${endpoints.PUBLICATIONS_API}/${id}`, publication);
    return await getSuccessApi<IPublicationDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function deletePublication(id: string) {
  console.log("Attempting to delete publication:", id);
  try {
    const result = await http.delete(`${endpoints.PUBLICATIONS_API}/${id}`);
    return await getSuccessApi(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

// Commentaires
export async function createComment(publicationId: string, comment: ICreateCommentDto) {
  console.log("Attempting to create comment for publication:", publicationId);
  try {
    const result = await http.post(endpoints.PUBLICATION_COMMENTS(publicationId), comment);
    return await getSuccessApi<ICommentDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getPublicationComments(publicationId: string) {
  console.log("Attempting to fetch comments for publication:", publicationId);
  try {
    const result = await http.get(endpoints.PUBLICATION_COMMENTS(publicationId));
    return await getSuccessApi<ICommentDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

// Favoris
export async function addToFavorites(publicationId: string, favorite: ICreateFavoriteDto) {
  console.log("Attempting to add publication to favorites:", publicationId);
  try {
    const result = await http.post(endpoints.PUBLICATION_FAVORITES(publicationId), favorite);
    return await getSuccessApi<IFavoriteDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function removeFromFavorites(publicationId: string, visiteurId: string) {
  console.log("Attempting to remove publication from favorites:", publicationId);
  try {
    const result = await http.delete(`${endpoints.PUBLICATION_FAVORITES(publicationId)}?visiteurId=${visiteurId}`);
    return await getSuccessApi(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getPublicationFavorites(publicationId: string) {
  console.log("Attempting to fetch favorites for publication:", publicationId);
  try {
    const result = await http.get(endpoints.PUBLICATION_FAVORITES(publicationId));
    return await getSuccessApi<IFavoriteDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}
