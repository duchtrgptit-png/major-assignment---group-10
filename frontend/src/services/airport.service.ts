
import api from "./api";

export interface Airport {
  _id: string;
  name: string;
  code: string;
  city: string;
  country: string;
}

export interface AirportPayload {
  name: string;
  code: string;
  city: string;
  country: string;
}

interface AirportResponse {
  success: boolean;
  count: number;
  data: Airport[];
}

// Lấy danh sách sân bay
export const getAirports = async (): Promise<Airport[]> => {
  const response = await api.get<AirportResponse>("/airports");
  return response.data.data;
};

// Thêm sân bay
export const createAirport = async (
  data: AirportPayload
): Promise<Airport> => {
  const response = await api.post("/airports", data);
  return response.data.data;
};

// Cập nhật sân bay
export const updateAirport = async (
  id: string,
  data: Partial<AirportPayload>
): Promise<Airport> => {
  const response = await api.put(`/airports/${id}`, data);
  return response.data.data;
};

// Xóa sân bay
export const deleteAirport = async (id: string): Promise<void> => {
  await api.delete(`/airports/${id}`);
};
