import { useState, useEffect } from 'react';
import { 
  createProperty, 
  getProperties, 
  getProperty, 
  updateProperty, 
  deleteProperty 
} from '@/service/property-api.service';
import { IPropertyDto, ICreatePropertyDto } from '@/types/property';

export const usePropertyApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (propertyData: ICreatePropertyDto): Promise<IPropertyDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await createProperty(propertyData);
      if (!response.hasError) {
        return response.data;
      } else {
        console.log("🔍 Erreur lors de la création de la propriété:", response.error);
        setError(response.error || 'Erreur lors de la création de la propriété');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la création de la propriété');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchAll = async (): Promise<IPropertyDto[] | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getProperties();
      if (!response.hasError) {
        return response.data;
      } else {
        setError(response.error?.message || 'Erreur lors de la récupération des propriétés');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération des propriétés');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchOne = async (id: string): Promise<IPropertyDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getProperty(id);
      if (!response.hasError) {
        return response.data;
      } else {
        setError(response.error?.message || 'Erreur lors de la récupération de la propriété');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération de la propriété');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, propertyData: Partial<ICreatePropertyDto>): Promise<IPropertyDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await updateProperty(id, propertyData);
      if (!response.hasError) {
        return response.data;
      } else {
        setError(response.error?.message || 'Erreur lors de la mise à jour de la propriété');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la mise à jour de la propriété');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await deleteProperty(id);
      if (!response.hasError) {
        return true;
      } else {
        setError(response.error?.message || 'Erreur lors de la suppression de la propriété');
        return false;
      }
    } catch (err) {
      setError('Erreur lors de la suppression de la propriété');
      return false;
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
    loading,
    error,
    clearError: () => setError(null)
  };
};

// Hook pour gérer une liste de propriétés
export const usePropertiesList = () => {
  const [properties, setProperties] = useState<IPropertyDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProperties = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getProperties();
      if (!response.hasError) {
        setProperties(response.data || []);
      } else {
        setError(response.error?.message || 'Erreur lors de la récupération des propriétés');
      }
    } catch (err) {
      setError('Erreur lors de la récupération des propriétés');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  return {
    properties,
    loading,
    error,
    refresh: loadProperties
  };
};
