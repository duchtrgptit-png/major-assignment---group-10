
import { useEffect, useState } from "react";
import {
  Search,
  CalendarCheck,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  X,
  Plane,
  UserRound,
  Ticket,
  Ban,
} from "lucide-react";

import {
  getBookings,
  getBookingById,
  cancelBooking,
  type Booking,
  type BookingTicket,
} from "../../services/booking.service";

function BookingList() {
  // ==============================
  // 1. STATE
  // ==============================

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [allBookings, setAllBookings] = useState<Booking[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const [selectedBooking, setSelectedBooking] =
    useState<Booking | null>(null);

  const [bookingTickets, setBookingTickets] = useState<BookingTicket[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);

  // ==============================
  // 2. THỐNG KÊ BOOKING
  // ==============================

  const pendingCount = allBookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const confirmedCount = allBookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const cancelledCount = allBookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  // ==============================
  // 3. HÀM XỬ LÝ
  // ==============================

  // Hiển thị trạng thái Booking
  const getStatus = (status: string) => {
    switch (status) {
      case "pending":
        return {
          label: "Chờ xác nhận",
          className: "bg-yellow-100 text-yellow-700",
        };

      case "confirmed":
        return {
          label: "Đã xác nhận",
          className: "bg-green-100 text-green-700",
        };

      case "cancelled":
        return {
          label: "Đã hủy",
          className: "bg-red-100 text-red-600",
        };

      default:
        return {
          label: status,
          className: "bg-gray-100 text-gray-600",
        };
    }
  };

  // Định dạng tiền Việt Nam
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("vi-VN") + " VNĐ";
  };

  // ==============================
  // 4. XỬ LÝ XEM CHI TIẾT BOOKING
  // ==============================

  const handleViewBooking = async (booking: Booking) => {
    try {
      setDetailLoading(true);
      setSelectedBooking(null);
      setBookingTickets([]);

      const response = await getBookingById(booking._id);

      setSelectedBooking({
        ...response.data.booking,
        userId: booking.userId,
      });

      setBookingTickets(response.data.tickets);
    } catch (error) {
      console.error("Lỗi khi lấy chi tiết Booking:", error);
      alert("Không thể tải chi tiết Booking. Vui lòng thử lại!");
    } finally {
      setDetailLoading(false);
    }
  };

  // Hủy Booking
  const handleCancelBooking = async (booking: Booking) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn hủy Booking ${booking.bookingCode}?`
    );

    if (!confirmed) return;

    try {
      await cancelBooking(booking._id);

      alert("Hủy Booking thành công!");

      await fetchBookings();
      await fetchBookingStatistics();

      if (selectedBooking?._id === booking._id) {
        setSelectedBooking(null);
        setBookingTickets([]);
      }
    } catch (error) {
      console.error("Lỗi khi hủy Booking:", error);
      alert("Không thể hủy Booking. Vui lòng thử lại!");
    }
  };

  // ==============================
  // 5. GỌI API LẤY DANH SÁCH
  // ==============================

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getBookings(
        page,
        limit,
        statusFilter === "all" ? undefined : statusFilter,
        search.trim() || undefined
      );

      setBookings(response.data);
      setTotal(response.total);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error("Lỗi khi tải danh sách Booking:", error);
      setError("Không thể tải danh sách Booking. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  // Lấy dữ liệu phục vụ thống kê toàn hệ thống
  const fetchBookingStatistics = async () => {
    try {
      const response = await getBookings(1, 10000);
      setAllBookings(response.data);
    } catch (error) {
      console.error("Lỗi khi tải thống kê Booking:", error);
    }
  };

  // ==============================
  // 6. USE EFFECT
  // ==============================

  useEffect(() => {
    fetchBookings();
  }, [page, statusFilter, search]);

  useEffect(() => {
    fetchBookingStatistics();
  }, []);

  // ==============================
  // 7. GIAO DIỆN
  // ==============================

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Booking Management
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Quản lý và theo dõi các đơn đặt vé
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Tổng Booking */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Tổng Booking</p>
            <CalendarCheck className="text-[#2c94e9]" size={22} />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {allBookings.length}
          </h2>
        </div>

        {/* Đang chờ */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Đang chờ xác nhận</p>
            <Clock className="text-yellow-600" size={22} />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {pendingCount}
          </h2>
        </div>

        {/* Đã xác nhận */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Đã xác nhận</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {confirmedCount}
          </h2>
        </div>

        {/* Đã hủy */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Đã hủy</p>
            <XCircle className="text-red-500" size={22} />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {cancelledCount}
          </h2>
        </div>

      </div>

      {/* Booking table */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">

        {/* Header và tìm kiếm */}
        <div className="flex flex-col gap-4 border-b p-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Danh sách Booking
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Quản lý thông tin các đơn đặt vé trong hệ thống
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* Search */}
            <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                placeholder="Tìm mã Booking..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full text-sm outline-none sm:w-48"
              />
            </div>

            {/* Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-[#2c94e9]"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="pending">Chờ xác nhận</option>
              <option value="confirmed">Đã xác nhận</option>
              <option value="cancelled">Đã hủy</option>
            </select>

          </div>
        </div>

        {/* Loading / Error / Table */}
        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Đang tải dữ liệu...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-500">
            {error}
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Mã Booking</th>
                  <th className="px-5 py-4">Khách hàng</th>
                  <th className="px-5 py-4">Chuyến bay</th>
                  <th className="px-5 py-4">Hành khách</th>
                  <th className="px-5 py-4">Tổng tiền</th>
                  <th className="px-5 py-4">Trạng thái</th>
                  <th className="px-5 py-4 text-center">Thao tác</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {bookings.map((booking) => {
                  const status = getStatus(booking.status);

                  return (
                    <tr
                      key={booking._id}
                      className="transition hover:bg-blue-50/40"
                    >

                      {/* Mã Booking */}
                      <td className="px-5 py-4">
                        <p className="font-bold text-gray-900">
                          {booking.bookingCode}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {new Date(booking.createdAt).toLocaleDateString("vi-VN")}
                        </p>
                      </td>

                      {/* Khách hàng */}
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {booking.userId?.fullName || "Không xác định"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {booking.userId?.email || "Không có email"}
                        </p>
                      </td>

                      {/* Chuyến bay */}
                      <td className="px-5 py-4">
                        <p className="font-bold text-gray-900">
                          {booking.flightId?.flightNumber || "Không xác định"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {booking.flightId
                            ? new Date(booking.flightId.departureTime).toLocaleString("vi-VN")
                            : "Không có thông tin chuyến bay"}
                        </p>
                      </td>

                      {/* Hành khách */}
                      <td className="px-5 py-4 text-gray-700">
                        {booking.passengers.length} người
                      </td>

                      {/* Tổng tiền */}
                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {formatCurrency(booking.totalAmount)}
                      </td>

                      {/* Trạng thái */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>

                      {/* Thao tác */}
                      <td className="px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">

                          {/* Xem chi tiết */}
                          <button
                            onClick={() => handleViewBooking(booking)}
                            className="rounded-lg p-2 text-[#2c94e9] transition hover:bg-blue-100"
                            title="Xem chi tiết Booking"
                          >
                            <Eye size={18} />
                          </button>

                          {/* Hủy Booking */}
                          {booking.status !== "cancelled" && (
                            <button
                              onClick={() => handleCancelBooking(booking)}
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-100"
                              title="Hủy Booking"
                            >
                              <Ban size={18} />
                            </button>
                          )}

                        </div>
                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

            {bookings.length === 0 && (
              <div className="p-10 text-center text-gray-500">
                <CalendarCheck
                  size={30}
                  className="mx-auto mb-2 text-gray-300"
                />
                Không tìm thấy Booking phù hợp.
              </div>
            )}

          </div>
        )}

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t px-5 py-4 sm:flex-row">

          <div className="text-sm text-gray-500">
            Tổng cộng {total} Booking
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => setPage((prev) => prev - 1)}
              disabled={page <= 1 || loading}
              className="cursor-pointer rounded-lg border px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Trang trước
            </button>

            <span className="text-sm text-gray-600">
              Trang {page} / {totalPages || 1}
            </span>

            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={page >= totalPages || loading}
              className="cursor-pointer rounded-lg bg-[#2c94e9] px-4 py-2 text-sm text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Trang sau
            </button>

          </div>
        </div>

      </div>

      {/* Modal chi tiết Booking */}
      {(detailLoading || selectedBooking) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-xl">

            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between border-b bg-white p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Chi tiết Booking
                </h2>

                {selectedBooking && (
                  <p className="mt-1 text-sm text-gray-500">
                    Mã Booking: {selectedBooking.bookingCode}
                  </p>
                )}
              </div>

              <button
                onClick={() => {
                  setSelectedBooking(null);
                  setBookingTickets([]);
                }}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                title="Đóng"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nội dung */}
            {detailLoading ? (
              <div className="p-10 text-center text-gray-500">
                Đang tải chi tiết Booking...
              </div>
            ) : selectedBooking && (
              <div className="space-y-6 p-5">

                {/* Thông tin Booking */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-bold text-gray-900">
                      Thông tin đơn đặt vé
                    </h3>

                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        getStatus(selectedBooking.status).className
                      }`}
                    >
                      {getStatus(selectedBooking.status).label}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 rounded-lg bg-gray-50 p-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-gray-500">Mã Booking</p>
                      <p className="mt-1 font-semibold">
                        {selectedBooking.bookingCode}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Ngày đặt</p>
                      <p className="mt-1 font-semibold">
                        {new Date(selectedBooking.createdAt).toLocaleString("vi-VN")}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Tổng tiền</p>
                      <p className="mt-1 font-bold text-[#2c94e9]">
                        {formatCurrency(selectedBooking.totalAmount)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Số hành khách</p>
                      <p className="mt-1 font-semibold">
                        {selectedBooking.passengers.length} người
                      </p>
                    </div>
                  </div>
                </section>

                {/* Thông tin khách hàng */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
                    <UserRound size={18} className="text-[#2c94e9]" />
                    Thông tin khách hàng
                  </h3>

                  <div className="rounded-lg border p-4">
                    <p className="font-semibold text-gray-900">
                      {selectedBooking.userId?.fullName || "Không xác định"}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Email: {selectedBooking.userId?.email || "Không có"}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Số điện thoại: {selectedBooking.userId?.phone || "Không có"}
                    </p>
                  </div>
                </section>

                {/* Thông tin chuyến bay */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
                    <Plane size={18} className="text-[#2c94e9]" />
                    Thông tin chuyến bay
                  </h3>

                  <div className="rounded-lg border p-4">
                    <p className="font-bold text-gray-900">
                      {selectedBooking.flightId?.flightNumber || "Không xác định"}
                    </p>

                    {selectedBooking.flightId && (
                      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs text-gray-500">Giờ khởi hành</p>
                          <p className="mt-1 text-sm font-semibold">
                            {new Date(
                              selectedBooking.flightId.departureTime
                            ).toLocaleString("vi-VN")}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">Giờ đến</p>
                          <p className="mt-1 text-sm font-semibold">
                            {new Date(
                              selectedBooking.flightId.arrivalTime
                            ).toLocaleString("vi-VN")}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Danh sách hành khách */}
                <section>
                  <h3 className="mb-3 font-bold text-gray-900">
                    Danh sách hành khách
                  </h3>

                  <div className="overflow-x-auto rounded-lg border">
                    <table className="w-full min-w-[600px] text-left text-sm">
                      <thead className="bg-gray-50 text-xs text-gray-500">
                        <tr>
                          <th className="px-4 py-3">Họ tên</th>
                          <th className="px-4 py-3">Ngày sinh</th>
                          <th className="px-4 py-3">Hộ chiếu</th>
                          <th className="px-4 py-3">Hạng vé</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y">
                        {selectedBooking.passengers.map((passenger, index) => (
                          <tr key={index}>
                            <td className="px-4 py-3 font-medium">
                              {passenger.fullName}
                            </td>

                            <td className="px-4 py-3">
                              {new Date(passenger.dateOfBirth).toLocaleDateString("vi-VN")}
                            </td>

                            <td className="px-4 py-3">
                              {passenger.passportNumber}
                            </td>

                            <td className="px-4 py-3 capitalize">
                              {passenger.ticketClass === "business"
                                ? "Thương gia"
                                : "Phổ thông"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Danh sách Ticket */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
                    <Ticket size={18} className="text-[#2c94e9]" />
                    Danh sách Ticket
                  </h3>

                  {bookingTickets.length === 0 ? (
                    <p className="rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-500">
                      Booking này chưa có Ticket.
                    </p>
                  ) : (
                    <div className="overflow-x-auto rounded-lg border">
                      <table className="w-full min-w-[600px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs text-gray-500">
                          <tr>
                            <th className="px-4 py-3">Mã Ticket</th>
                            <th className="px-4 py-3">Hành khách</th>
                            <th className="px-4 py-3">Ghế</th>
                            <th className="px-4 py-3">Hạng vé</th>
                            <th className="px-4 py-3">Trạng thái</th>
                          </tr>
                        </thead>

                        <tbody className="divide-y">
                          {bookingTickets.map((ticket) => (
                            <tr key={ticket._id}>
                              <td className="px-4 py-3 font-semibold">
                                {ticket.ticketNumber}
                              </td>

                              <td className="px-4 py-3">
                                {ticket.passengerName}
                              </td>

                              <td className="px-4 py-3">
                                {ticket.seatNumber || "Chưa xếp ghế"}
                              </td>

                              <td className="px-4 py-3 capitalize">
                                {ticket.ticketClass === "business"
                                  ? "Thương gia"
                                  : "Phổ thông"}
                              </td>

                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                                    ticket.status === "issued"
                                      ? "bg-green-100 text-green-700"
                                      : "bg-red-100 text-red-600"
                                  }`}
                                >
                                  {ticket.status === "issued"
                                    ? "Đã phát hành"
                                    : "Đã hủy"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default BookingList;
