
import api from "./api";

export interface Airline {
  _id: string;
  name: string;
  code: string;
}

interface AirlineResponse {
  success: boolean;
  count: number;
  data: Airline[];
}

// Lấy danh sách hãng hàng không
export const getAirlines = async (): Promise<Airline[]> => {
  const response = await api.get<AirlineResponse>("/airlines");
  return response.data.data;
};

// Thêm hãng hàng không
export const createAirline = async (
  data: Omit<Airline, "_id">
): Promise<Airline> => {
  const response = await api.post("/airlines", data);
  return response.data.data;
};

// Cập nhật hãng hàng không
export const updateAirline = async (
  id: string,
  data: Partial<Omit<Airline, "_id">>
): Promise<Airline> => {
  const response = await api.put(`/airlines/${id}`, data);
  return response.data.data;
};

// Xóa hãng hàng không
export const deleteAirline = async (id: string): Promise<void> => {
  await api.delete(`/airlines/${id}`);
};
