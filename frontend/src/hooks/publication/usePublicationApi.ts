import { useState, useEffect } from 'react';
import { 
  createPublication, 
  getPublications, 
  getPublication, 
  updatePublication, 
  deletePublication,
  createComment,
  getPublicationComments,
  addToFavorites,
  removeFromFavorites,
  getPublicationFavorites
} from '@/service/publication-api.service';
import { 
  IPublicationDto, 
  ICreatePublicationDto, 
  ICommentDto, 
  ICreateCommentDto, 
  IFavoriteDto, 
  ICreateFavoriteDto 
} from '@/types/property';

export const usePublicationApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (publicationData: ICreatePublicationDto): Promise<IPublicationDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await createPublication(publicationData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la création de la publication');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la création de la publication');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchAll = async (): Promise<IPublicationDto[] | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPublications();
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération des publications');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération des publications');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchOne = async (id: string): Promise<IPublicationDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPublication(id);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération de la publication');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération de la publication');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, publicationData: Partial<ICreatePublicationDto>): Promise<IPublicationDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await updatePublication(id, publicationData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la mise à jour de la publication');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la mise à jour de la publication');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await deletePublication(id);
      if (response.success) {
        return true;
      } else {
        setError(response.errorMessage || 'Erreur lors de la suppression de la publication');
        return false;
      }
    } catch (err) {
      setError('Erreur lors de la suppression de la publication');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Commentaires
  const addComment = async (publicationId: string, commentData: ICreateCommentDto): Promise<ICommentDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await createComment(publicationId, commentData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de l\'ajout du commentaire');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de l\'ajout du commentaire');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async (publicationId: string): Promise<ICommentDto[] | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPublicationComments(publicationId);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération des commentaires');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération des commentaires');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Favoris
  const addFavorite = async (publicationId: string, favoriteData: ICreateFavoriteDto): Promise<IFavoriteDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await addToFavorites(publicationId, favoriteData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de l\'ajout aux favoris');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de l\'ajout aux favoris');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (publicationId: string, visiteurId: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await removeFromFavorites(publicationId, visiteurId);
      if (response.success) {
        return true;
      } else {
        setError(response.errorMessage || 'Erreur lors de la suppression des favoris');
        return false;
      }
    } catch (err) {
      setError('Erreur lors de la suppression des favoris');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async (publicationId: string): Promise<IFavoriteDto[] | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPublicationFavorites(publicationId);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération des favoris');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération des favoris');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    create,
    fetchAll,
    fetchOne,
    update,
    remove,
    addComment,
    fetchComments,
    addFavorite,
    removeFavorite,
    fetchFavorites,
    loading,
    error,
    clearError: () => setError(null)
  };
};

// Hook pour gérer une liste de publications
export const usePublicationsList = () => {
  const [publications, setPublications] = useState<IPublicationDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPublications = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPublications();
      if (response.success) {
        setPublications(response.data || []);
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération des publications');
      }
    } catch (err) {
      setError('Erreur lors de la récupération des publications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPublications();
  }, []);

  return {
    publications,
    loading,
    error,
    refresh: loadPublications
  };
};
