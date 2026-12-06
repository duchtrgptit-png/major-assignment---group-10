
import { useEffect, useState } from "react";
import {
  Search,
  Ticket,
  CheckCircle,
  XCircle,
  Eye,
  Ban,
  X,
  Plane,
  CalendarCheck,
} from "lucide-react";

import {
  getTickets,
  getTicketById,
  cancelTicket,
  type Ticket as TicketType,
} from "../../services/ticket.service";

function TicketList() {
  // ==============================
  // 1. STATE
  // ==============================

  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [allTickets, setAllTickets] = useState<TicketType[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 10;

  const [selectedTicket, setSelectedTicket] =
    useState<TicketType | null>(null);

  const [detailLoading, setDetailLoading] = useState(false);

  // ==============================
  // 2. THỐNG KÊ
  // ==============================

  const issuedCount = allTickets.filter(
    (ticket) => ticket.status === "issued"
  ).length;

  const cancelledCount = allTickets.filter(
    (ticket) => ticket.status === "cancelled"
  ).length;

  // ==============================
  // 3. HÀM HỖ TRỢ
  // ==============================

  // Hiển thị trạng thái Ticket
  const getStatus = (status: string) => {
    switch (status) {
      case "issued":
        return {
          label: "Đã phát hành",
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

  // Hiển thị hạng vé
  const getTicketClass = (ticketClass: string) => {
    return ticketClass === "business" ? "Thương gia" : "Phổ thông";
  };

  // ==============================
  // 4. LẤY DANH SÁCH TICKET
  // ==============================

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTickets(
        page,
        limit,
        statusFilter === "all" ? undefined : statusFilter,
        search.trim() || undefined
      );

      setTickets(response.data);
      setTotal(response.total);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error("Lỗi khi tải danh sách Ticket:", error);
      setError("Không thể tải danh sách Ticket. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // 5. LẤY THỐNG KÊ TICKET
  // ==============================

  const fetchTicketStatistics = async () => {
    try {
      const response = await getTickets(1, 100);
      setAllTickets(response.data);
    } catch (error) {
      console.error("Lỗi khi tải thống kê Ticket:", error);
    }
  };

  // ==============================
  // 6. XEM CHI TIẾT TICKET
  // ==============================

  const handleViewTicket = async (ticket: TicketType) => {
    try {
      setDetailLoading(true);
      setSelectedTicket(null);

      const response = await getTicketById(ticket._id);
      setSelectedTicket(response.data);
    } catch (error) {
      console.error("Lỗi khi lấy chi tiết Ticket:", error);
      alert("Không thể tải chi tiết Ticket. Vui lòng thử lại!");
    } finally {
      setDetailLoading(false);
    }
  };

  // ==============================
  // 7. HỦY TICKET
  // ==============================

  const handleCancelTicket = async (ticket: TicketType) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn hủy Ticket ${ticket.ticketNumber}?`
    );

    if (!confirmed) return;

    try {
      await cancelTicket(ticket._id);

      alert("Hủy Ticket thành công!");

      await fetchTickets();
      await fetchTicketStatistics();

      if (selectedTicket?._id === ticket._id) {
        setSelectedTicket(null);
      }
    } catch (error) {
      console.error("Lỗi khi hủy Ticket:", error);
      alert("Không thể hủy Ticket. Vui lòng thử lại!");
    }
  };

  // ==============================
  // 8. USE EFFECT
  // ==============================

  useEffect(() => {
    fetchTickets();
  }, [page, statusFilter, search]);

  useEffect(() => {
    fetchTicketStatistics();
  }, []);

  // ==============================
  // 9. GIAO DIỆN
  // ==============================

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Ticket Management
        </h1>

        <p className="mt-1 text-sm text-gray-600">
          Quản lý và theo dõi vé máy bay trong hệ thống
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

        {/* Tổng Ticket */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Tổng Ticket</p>
            <Ticket className="text-[#2c94e9]" size={22} />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {allTickets.length}
          </h2>
        </div>

        {/* Đã phát hành */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Đã phát hành</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {issuedCount}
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

      {/* Ticket table */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">

        {/* Header và tìm kiếm */}
        <div className="flex flex-col gap-4 border-b p-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Danh sách Ticket
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Quản lý thông tin vé máy bay
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* Search */}
            <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
              <Search size={18} className="shrink-0 text-gray-400" />

              <input
                type="text"
                placeholder="Tìm mã vé hoặc hành khách..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full text-sm outline-none sm:w-56"
              />
            </div>

            {/* Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="whitespace-nowrap rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-[#2c94e9]"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="issued">Đã phát hành</option>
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

            <table className="w-full min-w-[1100px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="whitespace-nowrap px-5 py-4">Mã Ticket</th>
                  <th className="whitespace-nowrap px-5 py-4">Hành khách</th>
                  <th className="whitespace-nowrap px-5 py-4">Mã Booking</th>
                  <th className="whitespace-nowrap px-5 py-4">Chuyến bay</th>
                  <th className="whitespace-nowrap px-5 py-4">Ghế</th>
                  <th className="whitespace-nowrap px-5 py-4">Hạng vé</th>
                  <th className="whitespace-nowrap px-5 py-4">Trạng thái</th>
                  <th className="whitespace-nowrap px-5 py-4 text-center">
                    Thao tác
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {tickets.map((ticket) => {
                  const status = getStatus(ticket.status);

                  return (
                    <tr
                      key={ticket._id}
                      className="transition hover:bg-blue-50/40"
                    >

                      {/* Mã Ticket */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-bold text-gray-900">
                          {ticket.ticketNumber}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {new Date(ticket.createdAt).toLocaleDateString("vi-VN")}
                        </p>
                      </td>

                      {/* Hành khách */}
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-800">
                        {ticket.passengerName}
                      </td>

                      {/* Mã Booking */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {ticket.bookingId?.bookingCode || "Không xác định"}
                        </p>
                      </td>

                      {/* Chuyến bay */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-bold text-gray-900">
                          {ticket.flightId?.flightNumber || "Không xác định"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {ticket.flightId
                            ? new Date(
                                ticket.flightId.departureTime
                              ).toLocaleString("vi-VN")
                            : "Không có thông tin"}
                        </p>
                      </td>

                      {/* Ghế */}
                      <td className="whitespace-nowrap px-5 py-4">
                        {ticket.seatNumber || "Chưa xếp ghế"}
                      </td>

                      {/* Hạng vé */}
                      <td className="whitespace-nowrap px-5 py-4">
                        {getTicketClass(ticket.ticketClass)}
                      </td>

                      {/* Trạng thái */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>

                      {/* Thao tác */}
                      <td className="whitespace-nowrap px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">

                          <button
                            onClick={() => handleViewTicket(ticket)}
                            className="rounded-lg p-2 text-[#2c94e9] transition hover:bg-blue-100"
                            title="Xem chi tiết Ticket"
                          >
                            <Eye size={18} />
                          </button>

                          {ticket.status !== "cancelled" && (
                            <button
                              onClick={() => handleCancelTicket(ticket)}
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-100"
                              title="Hủy Ticket"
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

            {tickets.length === 0 && (
              <div className="p-10 text-center text-gray-500">
                <Ticket
                  size={30}
                  className="mx-auto mb-2 text-gray-300"
                />
                Không tìm thấy Ticket phù hợp.
              </div>
            )}

          </div>
        )}

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t px-5 py-4 sm:flex-row">

          <div className="text-sm text-gray-500">
            Tổng cộng {total} Ticket
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => setPage((prev) => prev - 1)}
              disabled={page <= 1 || loading}
              className="cursor-pointer rounded-lg border px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Trang trước
            </button>

            <span className="whitespace-nowrap text-sm text-gray-600">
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

      {/* Modal chi tiết Ticket */}
      {(detailLoading || selectedTicket) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">

            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between border-b bg-white p-5">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Chi tiết Ticket
                </h2>

                {selectedTicket && (
                  <p className="mt-1 text-sm text-gray-500">
                    Mã Ticket: {selectedTicket.ticketNumber}
                  </p>
                )}
              </div>

              <button
                onClick={() => setSelectedTicket(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                title="Đóng"
              >
                <X size={20} />
              </button>

            </div>

            {/* Nội dung */}
            {detailLoading ? (
              <div className="p-10 text-center text-gray-500">
                Đang tải chi tiết Ticket...
              </div>
            ) : selectedTicket ? (
              <div className="space-y-6 p-5">

                {/* Trạng thái */}
                <div className="flex items-center justify-between gap-3">

                  <h3 className="font-bold text-gray-900">
                    Thông tin vé
                  </h3>

                  <span
                    className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                      getStatus(selectedTicket.status).className
                    }`}
                  >
                    {getStatus(selectedTicket.status).label}
                  </span>

                </div>

                {/* Thông tin Ticket */}
                <div className="grid grid-cols-1 gap-4 rounded-lg bg-gray-50 p-4 sm:grid-cols-2">

                  <div>
                    <p className="text-xs text-gray-500">Mã Ticket</p>
                    <p className="mt-1 font-semibold">
                      {selectedTicket.ticketNumber}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Hành khách</p>
                    <p className="mt-1 font-semibold">
                      {selectedTicket.passengerName}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Số ghế</p>
                    <p className="mt-1 font-semibold">
                      {selectedTicket.seatNumber || "Chưa xếp ghế"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Hạng vé</p>
                    <p className="mt-1 font-semibold">
                      {getTicketClass(selectedTicket.ticketClass)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Ngày phát hành</p>
                    <p className="mt-1 font-semibold">
                      {new Date(selectedTicket.createdAt).toLocaleString("vi-VN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Cập nhật lần cuối</p>
                    <p className="mt-1 font-semibold">
                      {new Date(selectedTicket.updatedAt).toLocaleString("vi-VN")}
                    </p>
                  </div>

                </div>

                {/* Thông tin Booking */}
                <section>

                  <h3 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
                    <CalendarCheck size={18} className="text-[#2c94e9]" />
                    Thông tin Booking
                  </h3>

                  <div className="rounded-lg border p-4">

                    <p className="text-sm text-gray-500">Mã Booking</p>

                    <p className="mt-1 font-semibold">
                      {selectedTicket.bookingId?.bookingCode || "Không xác định"}
                    </p>

                    <p className="mt-3 text-sm text-gray-500">
                      Tổng tiền Booking
                    </p>

                    <p className="mt-1 font-semibold">
                      {selectedTicket.bookingId
                        ? selectedTicket.bookingId.totalAmount.toLocaleString("vi-VN") + " VNĐ"
                        : "Không có thông tin"}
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
                      {selectedTicket.flightId?.flightNumber || "Không xác định"}
                    </p>

                    {selectedTicket.flightId && (
                      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <div>
                          <p className="text-xs text-gray-500">
                            Giờ khởi hành
                          </p>

                          <p className="mt-1 text-sm font-semibold">
                            {new Date(
                              selectedTicket.flightId.departureTime
                            ).toLocaleString("vi-VN")}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            Giờ đến
                          </p>

                          <p className="mt-1 text-sm font-semibold">
                            {new Date(
                              selectedTicket.flightId.arrivalTime
                            ).toLocaleString("vi-VN")}
                          </p>
                        </div>

                      </div>
                    )}

                  </div>
                </section>

              </div>
            ) : null}

          </div>
        </div>
      )}

    </div>
  );
}

export default TicketList;
