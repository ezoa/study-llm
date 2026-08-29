"use client";

import { useState, useCallback } from "react";
import { searchZones, getZoneById, getZonesByCity, getPopularZones, getZoneByGeoCode, ZoneSearchParams } from "@/service/zone.service";
import { LocalisationDto } from "@/types/property";
import { useDebounce } from "@/hooks/utils/useDebounce";

export const useZoneSearch = (debounceDelay: number = 300) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<LocalisationDto[]>([]);

  const searchZonesByQuery = useCallback(async (params: ZoneSearchParams): Promise<LocalisationDto[]> => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await searchZones(params);
      console.log(JSON.stringify(response));
      
      if (!response.hasError && response.data) {
        const locations: LocalisationDto[] = response.data;
        setSearchResults(locations);
        return locations;
      } else {
        setError(response.error || "Erreur lors de la recherche de zones");
        setSearchResults([]);
        return [];
      }
    } catch (err) {
      setError("Erreur lors de la recherche de zones");
      setSearchResults([]);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const searchZonesWithDebounce = useDebounce(searchZonesByQuery, debounceDelay);

  const getZoneDetails = useCallback(async (id: string): Promise<LocalisationDto | null> => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getZoneById(id);
      
      if (!response.hasError && response.data) {
        const zone = response.data;
        return zone;
      } else {
        setError(response.error || "Erreur lors de la récupération des détails de la zone");
        return null;
      }
    } catch (err) {
      setError("Erreur lors de la récupération des détails de la zone");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getZoneByCoordinates = useCallback(async (lat: number, lng: number): Promise<LocalisationDto | null> => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getZoneByGeoCode(lat, lng);
  
      if (!response.hasError && response.data) {
        const zone = response.data;
        return zone;
      } else {
        setError(response.error || "Erreur lors de la récupération de la zone par geo code");
        return null;
      }
    } catch (err) {
      setError("Erreur lors de la récupération de la zone par geo code");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getZonesByCityName = useCallback(async (city: string): Promise<LocalisationDto[]> => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getZonesByCity(city);
      
      if (!response.hasError && response.data) {
        const locations: LocalisationDto[] = response.data
        
        return locations;
      } else {
        setError(response.error || "Erreur lors de la récupération des zones par ville");
        return [];
      }
    } catch (err) {
      setError("Erreur lors de la récupération des zones par ville");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getPopularZonesList = useCallback(async (): Promise<LocalisationDto[]> => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getPopularZones();
      
      if (!response.hasError && response.data) {
        const locations: LocalisationDto[] = response.data;
        return locations;
      } else {
        setError(response.error || "Erreur lors de la récupération des zones populaires");
        return [];
      }
    } catch (err) {
      setError("Erreur lors de la récupération des zones populaires");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    searchZonesByQuery,
    searchZonesWithDebounce,
    getZoneDetails,
    getZoneByCoordinates,
    getZonesByCityName,
    getPopularZonesList,
    searchResults,
    loading,
    error
  };
};
