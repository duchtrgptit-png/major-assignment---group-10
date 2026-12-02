
import { create } from "zustand";
import type { Flight } from "../types/flight";
import { getFlights } from "../services/flight.service";

interface FlightState {
  flights: Flight[];
  loading: boolean;
  error: string | null;

  page: number;
  limit: number;
  total: number;
  totalPages: number;

  fetchFlights: (page?: number) => Promise<void>;
}

export const useFlightStore = create<FlightState>((set) => ({
  flights: [],
  loading: false,
  error: null,

  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,

  fetchFlights: async (page = 1) => {
    try {
      set({ loading: true, error: null });

      const response = await getFlights(page);

      console.log("API response:", response);
      console.log("Flight data:", response.data);

      set({
        flights: Array.isArray(response.data) ? response.data : [],
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
        loading: false,
      });
    } catch (error) {
      console.error("Lỗi khi lấy danh sách chuyến bay:", error);

      set({
        loading: false,
        error: "Không thể tải danh sách chuyến bay!",
      });
    }
  },
}));
