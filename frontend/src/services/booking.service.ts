
import api from "./api";

// Kiểu dữ liệu Booking
export interface Booking {
  _id: string;
  bookingCode: string;
  userId: {
    _id: string;
    fullName: string;
    email: string;
    phone?: string;
  } | null;
  flightId: {
    _id: string;
    flightNumber: string;
    departureTime: string;
    arrivalTime: string;
    status: string;
  } | null;
  passengers: {
    fullName: string;
    dateOfBirth: string;
    passportNumber: string;
    ticketClass: "economy" | "business";
  }[];
  totalAmount: number;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
  updatedAt: string;
}

// Kiểu dữ liệu phản hồi API
interface BookingResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: Booking[];
}

// Admin lấy danh sách Booking
export const getBookings = async (
  page = 1,
  limit = 10,
  status?: string,
  search?: string
): Promise<BookingResponse> => {
  const response = await api.get<BookingResponse>("/bookings", {
    params: { page, limit, status, search },
  });

  return response.data;
};

// Kiểu dữ liệu Ticket nằm trong Booking
export interface BookingTicket {
  _id: string;
  ticketNumber: string;
  bookingId: string;
  flightId: string;
  passengerName: string;
  seatNumber?: string;
  ticketClass: "economy" | "business";
  status: "issued" | "cancelled";
  createdAt: string;
  updatedAt: string;
}

// Kiểu dữ liệu chi tiết Booking
export interface BookingDetailResponse {
  success: boolean;
  data: {
    booking: Booking;
    tickets: BookingTicket[];
  };
}

// Lấy chi tiết Booking
export const getBookingById = async (
  id: string
): Promise<BookingDetailResponse> => {
  const response = await api.get<BookingDetailResponse>(
    `/bookings/${id}`
  );

  return response.data;
};

// Admin hủy Booking
export const cancelBooking = async (id: string) => {
  const response = await api.put(`/bookings/${id}/cancel`);
  return response.data;
};





export interface MyTicket {
  _id: string;
  ticketNumber: string;
  bookingId: {
    _id: string;
    bookingCode: string;
    status: "pending" | "confirmed" | "cancelled";
    totalAmount: number;
  };
  flightId: {
    _id: string;
    flightNumber: string;
    departureTime: string;
    arrivalTime: string;
    status: string;
  };
  passengerName: string;
  seatNumber?: string;
  ticketClass: "economy" | "business";
  status: "issued" | "cancelled";
  createdAt: string;
  updatedAt: string;
}

interface MyTicketsResponse {
  success: boolean;
  count: number;
  data: MyTicket[];
}

// Người dùng lấy danh sách vé của chính mình
export const getMyTickets = async (): Promise<MyTicketsResponse> => {
  const response = await api.get<MyTicketsResponse>(
    "/bookings/my-tickets",
  );

  return response.data;
};
