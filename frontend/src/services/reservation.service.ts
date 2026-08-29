import apiClient from "@/lib/api-client";
import { Reservation } from "@/types/reservation";

export const useReservationService = () => {
  const fetchReservations = async (
    params: {
      page?: number;
      limit?: number;
      [key: string]: any;
    } = {}
  ) => {
    try {
      const response = await apiClient.get<Reservation[]>("/reservations", {
        params,
      });
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la récupération des réservations:", error);
      throw error;
    }
  };

  const fetchReservationById = async (id: string) => {
    try {
      const response = await apiClient.get<Reservation>(`/reservations/${id}`);
      return response.data;
    } catch (error) {
      console.error(
        `Erreur lors de la récupération de la réservation ${id}:`,
        error
      );
      throw error;
    }
  };

  const deleteReservation = async (id: string) => {
    try {
      await apiClient.delete(`/reservations/${id}`);
    } catch (error) {
      console.error(
        `Erreur lors de la suppression de la réservation ${id}:`,
        error
      );
      throw error;
    }
  };

  return {
    fetchReservations,
    fetchReservationById,
    deleteReservation,
  };
};
