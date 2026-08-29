"use client";

import { useApi } from "@/lib/api-client";
import { PropertyFormData } from "@/types/property";
import { useState } from "react";
import toast from "react-hot-toast";

export interface PropertyResponse {
  items: PropertyFormData[];
  total: number;
  page: number;
  limit: number;
}

export const usePropertyService = () => {
  const api = useApi();
  const [isLoading, setIsLoading] = useState(false);

  const debugLog = (type: string, message: any) => {
    console.group(`🔍 [PropertyService] ${type}`);
    console.log(message);
    console.groupEnd();
  };

  const fetchProperties = async (params?: URLSearchParams): Promise<PropertyResponse> => {
    try {
      setIsLoading(true);
      const queryString = params ? `?${params.toString()}` : '';
      
      debugLog('Request URL', `/properties${queryString}`);
      debugLog('Search Params', Object.fromEntries(params?.entries() || []));

      const startTime = performance.now();
      const data = await api.get<PropertyFormData[]>(`/properties${queryString}`);
      const endTime = performance.now();

      debugLog('API Response', {
        totalItems: data.length,
        firstItem: data[0],
        lastItem: data[data.length - 1],
        responseTime: `${(endTime - startTime).toFixed(2)}ms`
      });

      const response = {
        items: data || [],
        total: data.length || 0,
        page: Number(params?.get('page')) || 1,
        limit: Number(params?.get('limit')) || 10
      };

      debugLog('Formatted Response', response);
      return response;

    } catch (error: any) {
      debugLog('Error', {
        message: error.message,
        stack: error.stack,
        response: error.response?.data
      });
      console.error("❌ Erreur lors du chargement des propriétés:", error);
      toast.error(error.message || "Erreur lors du chargement des propriétés");
      return {
        items: [],
        total: 0,
        page: 1,
        limit: 10
      };
    } finally {
      setIsLoading(false);
    }
  };

  const buildSearchParams = ({
    page = 1,
    limit = 10,
    prixMin,
    prixMax,
    surfaceMin,
    surfaceMax,
    bedroom,
    bath,
    type,
    status,
    city,
    meuble,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    query
  }: {
    page?: number;
    limit?: number;
    prixMin?: number;
    prixMax?: number;
    surfaceMin?: number;
    surfaceMax?: number;
    bedroom?: number;
    bath?: number;
    type?: string;
    status?: string;
    city?: string;
    meuble?: boolean;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    query?: string;
  } = {}) => {
    debugLog('Search Parameters Input', {
      page, limit, prixMin, prixMax, surfaceMin, surfaceMax,
      bedroom, bath, type, status, city, meuble, sortBy, sortOrder
    });

    const params = new URLSearchParams();

    // Fonction helper pour ajouter un paramètre avec log
    const addParam = (key: string, value: string | undefined) => {
      if (value !== undefined) {
        params.append(key, value);
        debugLog(`Adding Parameter: ${key}`, value);
      }
    };

    // Paramètres de pagination
    addParam('page', page?.toString());
    addParam('limit', limit?.toString());

    // Paramètres de prix
    addParam('prixMin', prixMin?.toString());
    addParam('prixMax', prixMax?.toString());

    // Paramètres de surface
    addParam('surfaceMin', surfaceMin?.toString());
    addParam('surfaceMax', surfaceMax?.toString());

    // Paramètres de pièces
    if (bedroom !== undefined && bedroom > 0) addParam('bedroom', bedroom.toString());
    if (bath !== undefined && bath > 0) addParam('bath', bath.toString());

    // Type de propriété
    addParam('type', type);

    // Status (vente/location)
    if (status) {
      let apiStatus = status.toLowerCase();
      if (status === 'Buy') apiStatus = 'sale';
      if (status === 'Rent') apiStatus = 'rent';
      addParam('status', apiStatus);
    }

    // Ville
    if (city && city !== 'All Cities') {
      addParam('city', city);
    }

    // Meublé
    if (meuble !== undefined) {
      addParam('meuble', meuble.toString());
    }

    // Tri
    addParam('sortBy', sortBy);
    addParam('sortOrder', sortOrder);

    const finalParams = params.toString();
    debugLog('Final Search Parameters', {
      rawParams: Object.fromEntries(params.entries()),
      queryString: finalParams
    });

    return params;
  };

  return {
    isLoading,
    fetchProperties,
    buildSearchParams,
  };
};



// prixMin * ============> OK
// prixMax * ============> OK
// surfaceMin * =========> OK
// surfaceMax * =========> OK
// bedroom * ============> OK
// bath * 
// type * 
// status * =============> NOK
// city * 
// meuble * 
// page * 
// limit * 
// sortBy * 
// sortOrder * 