import { useState, useEffect } from 'react';
import { 
  getPropertyTypes, 
  getPropertyType, 
  createPropertyTypeApi, 
  updatePropertyTypeApi, 
  deletePropertyTypeApi
} from '@/service/property-type-api.service';
import { IPropertyTypeDto, ICreatePropertyTypeDto } from '@/types/property';

export const usePropertyTypeApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (propertyTypeData: ICreatePropertyTypeDto): Promise<IPropertyTypeDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await createPropertyTypeApi(propertyTypeData);
      if (!response.hasError && response.data) {
        return response.data;
      } else {
        setError(response.error || 'Erreur lors de la création du type de propriété');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la création du type de propriété');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchAll = async (): Promise<IPropertyTypeDto[] | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPropertyTypes();
      if (!response.hasError && response.data) {
        return response.data;
      } else {
        setError(response.error || 'Erreur lors de la récupération des types de propriétés');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération des types de propriétés');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchOne = async (id: string): Promise<IPropertyTypeDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPropertyType(id);
      if (!response.hasError && response.data) {
        return response.data;
      } else {
        setError(response.error || 'Erreur lors de la récupération du type de propriété');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la récupération du type de propriété');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, propertyTypeData: Partial<ICreatePropertyTypeDto>): Promise<IPropertyTypeDto | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await updatePropertyTypeApi(id, propertyTypeData);
      if (!response.hasError && response.data) {
        return response.data;
      } else {
        setError(response.error || 'Erreur lors de la mise à jour du type de propriété');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la mise à jour du type de propriété');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await deletePropertyTypeApi(id);
      if (!response.hasError) {
        return true;
      } else {
        setError(response.error || 'Erreur lors de la suppression du type de propriété');
        return false;
      }
    } catch (err) {
      setError('Erreur lors de la suppression du type de propriété');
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

// Hook pour gérer une liste de types de propriétés
export const usePropertyTypesList = () => {
  const [propertyTypes, setPropertyTypes] = useState<IPropertyTypeDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPropertyTypes = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getPropertyTypes();
      if (!response.hasError && response.data) {
        setPropertyTypes(response.data || []);
      } else {
        setError(response.error || 'Erreur lors de la récupération des types de propriétés');
      }
    } catch (err) {
      setError('Erreur lors de la récupération des types de propriétés');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPropertyTypes();
  }, []);

  return {
    propertyTypes,
    loading,
    error,
    refresh: loadPropertyTypes
  };
};
