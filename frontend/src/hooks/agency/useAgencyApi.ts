import { useState, useEffect } from 'react';
import { 
  getAgencies, 
  getAgency, 
  createAgencyApi, 
  updateAgencyApi, 
  deleteAgencyApi,
  getMyAgency
} from '@/service/agency-api.service';
import { IAgencyDto } from '@/types/user';

export const useAgencyApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (agencyData: Partial<IAgencyDto>): Promise<IAgencyDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await createAgencyApi(agencyData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la création de l\'agence');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la création de l\'agence');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchAll = async (): Promise<IAgencyDto[] | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getAgencies();
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération des agences');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération des agences');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchOne = async (id: string): Promise<IAgencyDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getAgency(id);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération de l\'agence');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération de l\'agence');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, agencyData: Partial<IAgencyDto>): Promise<IAgencyDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await updateAgencyApi(id, agencyData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la mise à jour de l\'agence');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la mise à jour de l\'agence');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await deleteAgencyApi(id);
      if (response.success) {
        return true;
      } else {
        setError(response.errorMessage || 'Erreur lors de la suppression de l\'agence');
        return false;
      }
    } catch (err) {
      setError('Erreur lors de la suppression de l\'agence');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const fetchMyAgency = async (): Promise<IAgencyDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getMyAgency();
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération de mon agence');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération de mon agence');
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
    fetchMyAgency,
    loading,
    error,
    clearError: () => setError(null)
  };
};

// Hook pour gérer une liste d'agences
export const useAgenciesList = () => {
  const [agencies, setAgencies] = useState<IAgencyDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAgencies = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getAgencies();
      if (response.success) {
        setAgencies(response.data || []);
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération des agences');
      }
    } catch (err) {
      setError('Erreur lors de la récupération des agences');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAgencies();
  }, []);

  return {
    agencies,
    loading,
    error,
    refresh: loadAgencies
  };
};

// Hook pour gérer mon agence
export const useMyAgency = () => {
  const [myAgency, setMyAgency] = useState<IAgencyDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMyAgency = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getMyAgency();
      if (response.success) {
        setMyAgency(response.data);
      } else {
        setError(response.errorMessage || 'Erreur lors de la récupération de mon agence');
      }
    } catch (err) {
      setError('Erreur lors de la récupération de mon agence');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyAgency();
  }, []);

  return {
    myAgency,
    loading,
    error,
    refresh: loadMyAgency
  };
};
