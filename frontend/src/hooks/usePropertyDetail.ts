"use client";

import { useApi } from "@/lib/api-client";
import { PropertyFormData } from "@/types/property";
import { useCallback, useEffect, useState } from "react";

export function usePropertyDetail(id: string) {
  const api = useApi();
  const [property, setProperty] = useState<PropertyFormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProperty = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    try {
      const data = await api.get<PropertyFormData>(`/properties/find/${id}`);
      setProperty(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Erreur lors du chargement de la propriété");
      setProperty(null);
    } finally {
      setLoading(false);
    }
  }, [id]); // Dépend uniquement de l'ID

  useEffect(() => {
    fetchProperty();
  }, [fetchProperty]); // Dépend de la fonction mémorisée

  return { property, loading, error };
}