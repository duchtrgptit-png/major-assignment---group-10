
import api from "./api";

export interface AirlineInfo {
  _id: string;
  name: string;
  code: string;
}

export interface Aircraft {
  _id: string;
  aircraftCode: string;
  model: string;
  manufacturer: string;
  airlineId: AirlineInfo;
  totalSeats: number;
  seatConfiguration: {
    economy: number;
    business: number;
  };
  status: "active" | "inactive";
}

// Dữ liệu gửi lên khi thêm máy bay
export interface AircraftPayload {
  aircraftCode: string;
  model: string;
  manufacturer: string;
  airlineId: string;
  totalSeats: number;
  seatConfiguration: {
    economy: number;
    business: number;
  };
  status: "active" | "inactive";
}

interface AircraftResponse {
  success: boolean;
  count: number;
  data: Aircraft[];
}

// Lấy danh sách máy bay
export const getAircrafts = async (): Promise<Aircraft[]> => {
  const response = await api.get<AircraftResponse>("/aircrafts");
  return response.data.data;
};

// Thêm máy bay
export const createAircraft = async (
  data: AircraftPayload
): Promise<Aircraft> => {
  const response = await api.post("/aircrafts", data);
  return response.data.data;
};

// Cập nhật máy bay
export const updateAircraft = async (
  id: string,
  data: Partial<AircraftPayload>
): Promise<Aircraft> => {
  const response = await api.put(`/aircrafts/${id}`, data);
  return response.data.data;
};

// Xóa máy bay
export const deleteAircraft = async (id: string): Promise<void> => {
  await api.delete(`/aircrafts/${id}`);
};
