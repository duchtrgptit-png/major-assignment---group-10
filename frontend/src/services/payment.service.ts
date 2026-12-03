
import api from "./api";

// Kiểu dữ liệu Payment
export interface Payment {
  _id: string;

  bookingId: {
    _id: string;
    bookingCode: string;
    totalAmount: number;
    status: string;
  } | null;

  amount: number;
  method: string;
  status: "pending" | "success" | "failed";

  transactionCode?: string;
  paidAt?: string;

  createdAt: string;
  updatedAt: string;
}

// Kiểu dữ liệu phản hồi API
interface PaymentResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: Payment[];
}

// Admin lấy danh sách Payment
export const getPayments = async (
  page = 1,
  limit = 10
): Promise<PaymentResponse> => {
  const response = await api.get<PaymentResponse>("/payments", {
    params: { page, limit },
  });

  return response.data;
};

// Lấy danh sách Payment theo Booking
export const getPaymentsByBooking = async (bookingId: string) => {
  const response = await api.get(`/payments/booking/${bookingId}`);
  return response.data;
};
