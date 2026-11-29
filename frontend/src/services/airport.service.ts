
import api from "./api";

export interface Airport {
  _id: string;
  name: string;
  code: string;
  city: string;
}

interface AirportResponse {
  success: boolean;
  count: number;
  data: Airport[];
}

export const getAirports = async (): Promise<Airport[]> => {
  const response = await api.get<AirportResponse>("/airports");

  return response.data.data;
};
