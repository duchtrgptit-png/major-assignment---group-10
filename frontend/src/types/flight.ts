
export interface AirlineInfo {
  _id: string;
  name: string;
  code: string;
}

export interface AircraftInfo {
  _id: string;
  aircraftCode: string;
  model: string;
  manufacturer: string;
}

export interface AirportInfo {
  _id: string;
  name: string;
  code: string;
  city: string;
}

export interface Flight {
  _id: string;
  flightNumber: string;

  airlineId: AirlineInfo;
  aircraftId: AircraftInfo;

  departureAirportId: AirportInfo;
  arrivalAirportId: AirportInfo;

  departureTime: string;
  arrivalTime: string;

  economyPrice: number;
  businessPrice: number;

  status: "scheduled" | "delayed" | "cancelled" | "completed";
}

export interface FlightPayload {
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