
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

// Admin lấy chi tiết Booking
export const getBookingById = async (id: string) => {
  const response = await api.get(`/bookings/${id}`);
  return response.data;
};

// Admin hủy Booking
export const cancelBooking = async (id: string) => {
  const response = await api.put(`/bookings/${id}/cancel`);
  return response.data;
};
