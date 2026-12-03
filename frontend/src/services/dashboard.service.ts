
import api from "./api";

export interface DashboardStats {
  bookings: {
    total: number;
    pending: number;
    confirmed: number;
    cancelled: number;
  };

  tickets: {
    total: number;
    issued: number;
    cancelled: number;
  };

  payments: {
    total: number;
    success: number;
    failed: number;
    pending: number;
    totalSuccessfulPayments: number;
  };

  recentPayments: {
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
  }[];
}

interface DashboardResponse {
  success: boolean;
  data: DashboardStats;
}

// Lấy dữ liệu thống kê Dashboard
export const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api.get<DashboardResponse>("/dashboard");

  return response.data.data;
};
