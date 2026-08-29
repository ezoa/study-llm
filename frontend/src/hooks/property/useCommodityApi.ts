"use client";

import { useState, useEffect } from "react";
import { searchCommodites, createCommodite, updateCommodite, deleteCommodite } from "@/service/commodite.service";
import { ICommoditeDto, ICreateCommoditeDto } from "@/types/commodite";

// Hook pour récupérer la liste des commodités
export const useCommoditiesList = () => {
  const [commodities, setCommodities] = useState<ICommoditeDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCommodities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await searchCommodites();
      
      if (!response.hasError && response.data) {
        setCommodities(response.data);
      } else {
        setError(response.error || "Erreur lors de la récupération des commodités");
      }
    } catch (err) {
      setError("Erreur lors de la récupération des commodités");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommodities();
  }, []);

  return {
    commodities,
    loading,
    error,
    refetch: fetchCommodities
  };
};

// Hook pour les opérations CRUD des commodités
export const useCommodityApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (commodity: ICreateCommoditeDto): Promise<ICommoditeDto | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await createCommodite(commodity);
      
      if (!response.hasError && response.data) {
        return response.data;
      } else {
        setError(response.error || "Erreur lors de la création de la commodité");
        return null;
      }
    } catch (err) {
      setError("Erreur lors de la création de la commodité");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, commodity: ICreateCommoditeDto): Promise<ICommoditeDto | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await updateCommodite(id, commodity);
      
      if (!response.hasError && response.data) {
        return response.data[0]; // Le service retourne un tableau
      } else {
        setError(response.error || "Erreur lors de la mise à jour de la commodité");
        return null;
      }
    } catch (err) {
      setError("Erreur lors de la mise à jour de la commodité");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      const response = await deleteCommodite(id);
      
      if (!response.hasError) {
        return true;
      } else {
        setError(response.error || "Erreur lors de la suppression de la commodité");
        return false;
      }
    } catch (err) {
      setError("Erreur lors de la suppression de la commodité");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    create,
    update,
    remove,
    loading,
    error
  };
};
