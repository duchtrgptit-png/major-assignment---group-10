
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Plane,
  Ticket,
  CreditCard,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

import {
  getDashboardStats,
  type DashboardStats,
} from "../../services/dashboard.service";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const paymentStatus = {
  success: {
    label: "Thành công",
    className: "bg-green-100 text-green-700",
  },
  failed: {
    label: "Thất bại",
    className: "bg-red-100 text-red-700",
  },
  pending: {
    label: "Đang chờ",
    className: "bg-yellow-100 text-yellow-700",
  },
};

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error("Lỗi khi tải Dashboard:", err);
        setError("Không thể tải dữ liệu Dashboard. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
        <p className="text-gray-500">Đang tải dữ liệu Dashboard...</p>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="rounded-lg bg-white p-6 text-center text-red-600 shadow-sm">
          {error || "Không có dữ liệu Dashboard."}
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Tổng Booking",
      value: stats.bookings.total,
      description: `${stats.bookings.pending} đang chờ xác nhận`,
      icon: CalendarDays,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Tổng Ticket",
      value: stats.tickets.total,
      description: `${stats.tickets.issued} vé đã phát hành`,
      icon: Ticket,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Tổng Payment",
      value: stats.payments.total,
      description: `${stats.payments.success} giao dịch thành công`,
      icon: CreditCard,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Tổng doanh thu",
      value: formatCurrency(stats.payments.totalSuccessfulPayments),
      description: "Chỉ tính giao dịch thành công",
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Tổng quan hoạt động hệ thống đặt vé máy bay
        </p>
      </div>

      {/* Tổng quan */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-800">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-lg p-3 ${card.color}`}>
                  <Icon size={24} />
                </div>
              </div>

              <p className="mt-4 text-sm text-gray-500">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Thống kê chi tiết */}
      <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Booking */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <CalendarDays className="text-blue-500" size={20} />
            <h2 className="font-semibold text-gray-800">
              Trạng thái Booking
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Đang chờ</span>
              <span className="font-semibold text-yellow-600">
                {stats.bookings.pending}
              </span>
            </div>

            <div className="h-2 rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full bg-yellow-400"
                style={{
                  width: `${stats.bookings.total ? (stats.bookings.pending / stats.bookings.total) * 100 : 0}%`,
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Đã xác nhận</span>
              <span className="font-semibold text-green-600">
                {stats.bookings.confirmed}
              </span>
            </div>

            <div className="h-2 rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full bg-green-500"
                style={{
                  width: `${stats.bookings.total ? (stats.bookings.confirmed / stats.bookings.total) * 100 : 0}%`,
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Đã hủy</span>
              <span className="font-semibold text-red-600">
                {stats.bookings.cancelled}
              </span>
            </div>

            <div className="h-2 rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full bg-red-500"
                style={{
                  width: `${stats.bookings.total ? (stats.bookings.cancelled / stats.bookings.total) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Ticket */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <Plane className="text-purple-500" size={20} />
            <h2 className="font-semibold text-gray-800">
              Trạng thái Ticket
            </h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle size={17} className="text-green-500" />
                Đã phát hành
              </div>
              <span className="font-semibold text-gray-800">
                {stats.tickets.issued}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <XCircle size={17} className="text-red-500" />
                Đã hủy
              </div>
              <span className="font-semibold text-gray-800">
                {stats.tickets.cancelled}
              </span>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">Tổng số vé</p>
              <p className="mt-1 text-2xl font-bold text-gray-800">
                {stats.tickets.total}
              </p>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <CreditCard className="text-green-500" size={20} />
            <h2 className="font-semibold text-gray-800">
              Trạng thái Payment
            </h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle size={17} className="text-green-500" />
                Thành công
              </div>
              <span className="font-semibold text-green-600">
                {stats.payments.success}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <XCircle size={17} className="text-red-500" />
                Thất bại
              </div>
              <span className="font-semibold text-red-600">
                {stats.payments.failed}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock size={17} className="text-yellow-500" />
                Đang chờ
              </div>
              <span className="font-semibold text-yellow-600">
                {stats.payments.pending}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Giao dịch gần đây */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Giao dịch gần đây
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            5 giao dịch thanh toán mới nhất
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 font-medium">Mã Booking</th>
                <th className="px-6 py-4 font-medium">Mã giao dịch</th>
                <th className="px-6 py-4 font-medium">Phương thức</th>
                <th className="px-6 py-4 font-medium">Số tiền</th>
                <th className="px-6 py-4 font-medium">Trạng thái</th>
                <th className="px-6 py-4 font-medium">Thời gian</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {stats.recentPayments.map((payment) => {
                const status = paymentStatus[payment.status];

                return (
                  <tr key={payment._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {payment.bookingId?.bookingCode || "Không xác định"}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {payment.transactionCode || "—"}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {payment.method}
                    </td>

                    <td className="px-6 py-4 font-medium text-gray-800">
                      {formatCurrency(payment.amount)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(payment.createdAt)}
                    </td>
                  </tr>
                );
              })}

              {stats.recentPayments.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    Chưa có giao dịch thanh toán nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
