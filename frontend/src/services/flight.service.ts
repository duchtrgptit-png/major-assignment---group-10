
import api from "./api";
import type { Flight } from "../types/flight";

interface FlightResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: Flight[];
}

// Lấy danh sách chuyến bay
export const getFlights = async (): Promise<Flight[]> => {
  const response = await api.get<FlightResponse>("/flights");

  return response.data.data;
};

// Lấy chi tiết một chuyến bay
export const getFlightById = async (id: string): Promise<Flight> => {
  const response = await api.get(`/flights/${id}`);

  return response.data.data;
};

// Thêm chuyến bay

export interface CreateFlightPayload {
  flightNumber: string;
  airlineId: string;
  aircraftId: string;
  departureAirportId: string;
  arrivalAirportId: string;
  departureTime: string;
  arrivalTime: string;
  economyPrice: number;
  businessPrice: number;
  status: "scheduled" | "delayed" | "cancelled" | "completed";
}

export const createFlight = async (
  data: CreateFlightPayload
) => {
  const response = await api.post("/flights", data);
  return response.data;
};


// Cập nhật chuyến bay
export const updateFlight = async (
  id: string,
  data: Partial<Flight>
) => {
  const response = await api.put(`/flights/${id}`, data);

  return response.data;
};

// Xóa chuyến bay
export const deleteFlight = async (id: string) => {
  const response = await api.delete(`/flights/${id}`);

  return response.data;
};
