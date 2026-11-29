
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

interface AircraftResponse {
  success: boolean;
  count: number;
  data: Aircraft[];
}

export const getAircrafts = async (): Promise<Aircraft[]> => {
  const response = await api.get<AircraftResponse>("/aircrafts");

  return response.data.data;
};
