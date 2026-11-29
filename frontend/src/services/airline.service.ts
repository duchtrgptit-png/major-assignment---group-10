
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

export const getAirlines = async (): Promise<Airline[]> => {
  const response = await api.get<AirlineResponse>("/airlines");

  return response.data.data;
};
