
import api from "./api";

// Kiểu dữ liệu Ticket
export interface Ticket {
  _id: string;
  ticketNumber: string;
  passengerName: string;
  bookingId: {
    _id: string;
    bookingCode: string;
    totalAmount: number;
    status: string;
  } | null;
  flightId: {
    _id: string;
    flightNumber: string;
    departureTime: string;
    arrivalTime: string;
    status: string;
  } | null;
  seatNumber: string;
  ticketClass: "economy" | "business";
  price: number;
  status: "issued" | "cancelled";
  createdAt: string;
  updatedAt: string;
}

// Kiểu dữ liệu phản hồi API
interface TicketResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: Ticket[];
}

// Admin lấy danh sách Ticket
export const getTickets = async (
  page = 1,
  limit = 10,
  status?: string,
  search?: string
): Promise<TicketResponse> => {
  const response = await api.get<TicketResponse>("/tickets", {
    params: { page, limit, status, search },
  });

  return response.data;
};

// Admin lấy chi tiết Ticket
export const getTicketById = async (id: string) => {
  const response = await api.get(`/tickets/${id}`);
  return response.data;
};

// Admin hủy Ticket
export const cancelTicket = async (id: string) => {
  const response = await api.put(`/tickets/${id}/cancel`);
  return response.data;
};
