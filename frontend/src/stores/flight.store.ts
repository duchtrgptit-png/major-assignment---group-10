
import { create } from "zustand";
import type { Flight } from "../types/flight";
import { getFlights } from "../services/flight.service";

interface FlightState {
  flights: Flight[];
  loading: boolean;
  error: string | null;

  fetchFlights: () => Promise<void>;
}

export const useFlightStore = create<FlightState>((set) => ({
  // Danh sách chuyến bay
  flights: [],

  // Trạng thái tải dữ liệu
  loading: false,

  // Thông báo lỗi
  error: null,

  // Hàm lấy danh sách chuyến bay từ Backend
  fetchFlights: async () => {
    try {
      set({ loading: true, error: null });

      const flights = await getFlights();

      set({
        flights: flights,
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
