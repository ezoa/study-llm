// services/visits.service.ts
import { useApi } from "@/lib/api-client";
import { useCallback } from "react";

export const useVisitsService = () => {
  const api = useApi();

  const fetchVisits = useCallback(
    async (params: any) => {
      const response = await api.get("/visites", { params });
      return response;
    },
    [api]
  );

  const deleteVisit = useCallback(
    async (id: string) => {
      await api.delete(`/visites/${id}`);
    },
    [api]
  );

  const updateVisit = useCallback(
    async (id: string, data: any) => {
      await api.put(`/visites/${id}`, data);
    },
    [api]
  );

  return {
    fetchVisits,
    deleteVisit,
    updateVisit,
  };
};
