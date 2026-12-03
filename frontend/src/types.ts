export type TicketClass = "economy" | "business";

export interface Airport { _id: string; name: string; code: string; city: string }
export interface Airline { _id: string; name: string; code: string }

export interface Flight {
  _id: string;
  flightNumber: string;
  airlineId: Airline;
  departureAirportId: Airport;
  arrivalAirportId: Airport;
  departureTime: string;
  arrivalTime: string;
  economyPrice: number;
  businessPrice: number;
  status: "scheduled" | "delayed" | "cancelled" | "completed";
}

export interface PassengerInput {
  fullName: string;
  dateOfBirth: string;
  passportNumber: string;
  ticketClass: TicketClass;
}

export interface Booking {
  _id: string;
  bookingCode: string;
  totalAmount: number;
  status: "pending" | "confirmed" | "cancelled";
  passengers: PassengerInput[];
  flightId: { _id: string };
}

export interface Ticket {
  _id: string;
  ticketNumber: string;
  passengerName: string;
  seatNumber?: string;
  ticketClass: TicketClass;
  status: "issued" | "cancelled";
}
