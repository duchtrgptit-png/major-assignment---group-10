
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plane,
  Clock,
  CheckCircle,
  Plus,
  Eye,
  Pencil,
  Trash2,
  X,
  CalendarDays,
} from "lucide-react";

import {
  getFlights,
  createFlight,
  updateFlight,
  deleteFlight,
  type CreateFlightPayload,
} from "../../services/flight.service";

import { getAirlines } from "../../services/airline.service";
import { getAircrafts } from "../../services/aircraft.service";
import { getAirports } from "../../services/airport.service";

import type { Flight, FlightPayload } from "../../types/flight";

type AirlineOption = {
  _id: string;
  name: string;
  code: string;
};

type AircraftOption = {
  _id: string;
  aircraftCode: string;
  model: string;
  manufacturer: string;
  airlineId: string | { _id: string };
  status: "active" | "inactive";
};

type AirportOption = {
  _id: string;
  name: string;
  code: string;
  city: string;
};

type FlightFormData = {
  flightNumber: string;
  airlineId: string;
  aircraftId: string;
  departureAirportId: string;
  arrivalAirportId: string;
  departureTime: string;
  arrivalTime: string;
  economyPrice: string;
  businessPrice: string;
  status: Flight["status"];
};

const initialForm: FlightFormData = {
  flightNumber: "",
  airlineId: "",
  aircraftId: "",
  departureAirportId: "",
  arrivalAirportId: "",
  departureTime: "",
  arrivalTime: "",
  economyPrice: "",
  businessPrice: "",
  status: "scheduled",
};

function formatDateTime(value: string) {
  if (!value) return "--";

  return new Date(value).toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function toDateTimeLocal(value: string) {
  if (!value) return "";

  const date = new Date(value);
  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function formatCurrency(value: number) {
  return Number(value || 0).toLocaleString("vi-VN") + " VNĐ";
}

function getStatus(status: Flight["status"]) {
  switch (status) {
    case "scheduled":
      return {
        label: "Đã lên lịch",
        className: "bg-blue-100 text-blue-700",
      };

    case "delayed":
      return {
        label: "Bị hoãn",
        className: "bg-yellow-100 text-yellow-700",
      };

    case "cancelled":
      return {
        label: "Đã hủy",
        className: "bg-red-100 text-red-600",
      };

    case "completed":
      return {
        label: "Hoàn thành",
        className: "bg-green-100 text-green-700",
      };

    default:
      return {
        label: status,
        className: "bg-gray-100 text-gray-600",
      };
  }
}

function FlightList() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [allFlights, setAllFlights] = useState<Flight[]>([]);

  const [airlines, setAirlines] = useState<AirlineOption[]>([]);
  const [aircrafts, setAircrafts] = useState<AircraftOption[]>([]);
  const [airports, setAirports] = useState<AirportOption[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFlight, setEditingFlight] = useState<Flight | null>(null);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);

  const [form, setForm] = useState<FlightFormData>(initialForm);
  const [saving, setSaving] = useState(false);

  const scheduledCount = allFlights.filter(
    (flight) => flight.status === "scheduled"
  ).length;

  const delayedCount = allFlights.filter(
    (flight) => flight.status === "delayed"
  ).length;

  const cancelledCount = allFlights.filter(
    (flight) => flight.status === "cancelled"
  ).length;

  const completedCount = allFlights.filter(
    (flight) => flight.status === "completed"
  ).length;

  // Lọc máy bay theo hãng hàng không được chọn.
  const availableAircrafts = useMemo(() => {
    if (!form.airlineId) return [];

    return aircrafts.filter((aircraft) => {
      const aircraftAirlineId =
        typeof aircraft.airlineId === "string"
          ? aircraft.airlineId
          : aircraft.airlineId?._id;

      return (
        aircraftAirlineId === form.airlineId &&
        aircraft.status === "active"
      );
    });
  }, [aircrafts, form.airlineId]);

  const fetchFlights = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getFlights(page, limit);

      setFlights(response.data);
      setTotal(response.total);
      setTotalPages(response.totalPages || 1);
    } catch (err) {
      console.error("Lỗi khi tải danh sách chuyến bay:", err);
      setError("Không thể tải danh sách chuyến bay. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

 const fetchAllFlights = async () => {
  try {
    // Lấy trang đầu tiên để biết tổng số trang
    const firstResponse = await getFlights(1, limit);

    let allData = [...firstResponse.data];

    // Nếu còn trang khác thì tiếp tục lấy
    const totalPageCount = firstResponse.totalPages || 1;

    if (totalPageCount > 1) {
      const remainingPages = await Promise.all(
        Array.from({ length: totalPageCount - 1 }, (_, index) =>
          getFlights(index + 2, limit)
        )
      );

      remainingPages.forEach((response) => {
        allData = [...allData, ...response.data];
      });
    }

    setAllFlights(allData);

    console.log("Dữ liệu thống kê chuyến bay:", allData);
  } catch (err) {
    console.error("Lỗi khi tải thống kê chuyến bay:", err);
  }
};
  const fetchFormOptions = async () => {
    try {
      const [airlineData, aircraftData, airportData] = await Promise.all([
        getAirlines(),
        getAircrafts(),
        getAirports(),
      ]);

      setAirlines(airlineData);
      setAircrafts(aircraftData);
      setAirports(airportData);
    } catch (err) {
      console.error("Lỗi khi tải dữ liệu form chuyến bay:", err);
      alert("Không thể tải danh sách hãng bay, máy bay hoặc sân bay!");
    }
  };

  useEffect(() => {
    fetchFlights();
  }, [page]);

  useEffect(() => {
    fetchAllFlights();
    fetchFormOptions();
  }, []);

  // Tìm kiếm và lọc trạng thái trên dữ liệu trang hiện tại.
  const filteredFlights = useMemo(() => {
    return flights.filter((flight) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        !keyword ||
        flight.flightNumber.toLowerCase().includes(keyword) ||
        flight.airlineId?.name?.toLowerCase().includes(keyword) ||
        flight.departureAirportId?.code?.toLowerCase().includes(keyword) ||
        flight.arrivalAirportId?.code?.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "all" || flight.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [flights, search, statusFilter]);

  const handleFormChange = (
    field: keyof FlightFormData,
    value: string
  ) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };

      // Khi đổi hãng bay, bỏ lựa chọn máy bay cũ.
      if (field === "airlineId") {
        next.aircraftId = "";
      }

      return next;
    });
  };

  const openCreateModal = () => {
    setEditingFlight(null);
    setForm(initialForm);
    setIsModalOpen(true);
  };

  const openEditModal = (flight: Flight) => {
    setEditingFlight(flight);

    setForm({
      flightNumber: flight.flightNumber,
      airlineId: flight.airlineId?._id || "",
      aircraftId: flight.aircraftId?._id || "",
      departureAirportId: flight.departureAirportId?._id || "",
      arrivalAirportId: flight.arrivalAirportId?._id || "",
      departureTime: toDateTimeLocal(flight.departureTime),
      arrivalTime: toDateTimeLocal(flight.arrivalTime),
      economyPrice: String(flight.economyPrice),
      businessPrice: String(flight.businessPrice),
      status: flight.status,
    });

    setIsModalOpen(true);
  };

  const validateForm = () => {
    if (
      !form.flightNumber.trim() ||
      !form.airlineId ||
      !form.aircraftId ||
      !form.departureAirportId ||
      !form.arrivalAirportId ||
      !form.departureTime ||
      !form.arrivalTime ||
      !form.economyPrice ||
      !form.businessPrice
    ) {
      alert("Vui lòng nhập đầy đủ thông tin chuyến bay!");
      return false;
    }

    if (form.departureAirportId === form.arrivalAirportId) {
      alert("Sân bay đi và sân bay đến không được trùng nhau!");
      return false;
    }

    if (
      new Date(form.arrivalTime).getTime() <=
      new Date(form.departureTime).getTime()
    ) {
      alert("Thời gian đến phải sau thời gian khởi hành!");
      return false;
    }

    if (
      Number(form.economyPrice) <= 0 ||
      Number(form.businessPrice) <= 0
    ) {
      alert("Giá vé phải lớn hơn 0!");
      return false;
    }

    if (
      Number(form.businessPrice) < Number(form.economyPrice)
    ) {
      alert("Giá vé thương gia không được thấp hơn giá vé phổ thông!");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) return;

    const payload: CreateFlightPayload = {
      flightNumber: form.flightNumber.trim().toUpperCase(),
      airlineId: form.airlineId,
      aircraftId: form.aircraftId,
      departureAirportId: form.departureAirportId,
      arrivalAirportId: form.arrivalAirportId,
      departureTime: new Date(form.departureTime).toISOString(),
      arrivalTime: new Date(form.arrivalTime).toISOString(),
      economyPrice: Number(form.economyPrice),
      businessPrice: Number(form.businessPrice),
      status: form.status,
    };

    try {
      setSaving(true);

      if (editingFlight) {
        await updateFlight(editingFlight._id, payload as Partial<FlightPayload>);
        alert("Cập nhật chuyến bay thành công!");
      } else {
        await createFlight(payload);
        alert("Thêm chuyến bay thành công!");
      }

      setIsModalOpen(false);
      setEditingFlight(null);
      setForm(initialForm);

      await fetchFlights();
      await fetchAllFlights();
    } catch (err) {
      console.error("Lỗi khi lưu chuyến bay:", err);
      alert("Không thể lưu chuyến bay. Vui lòng kiểm tra dữ liệu và thử lại!");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (flight: Flight) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa chuyến bay ${flight.flightNumber}?`
    );

    if (!confirmed) return;

    try {
      await deleteFlight(flight._id);

      alert("Xóa chuyến bay thành công!");

      if (selectedFlight?._id === flight._id) {
        setSelectedFlight(null);
      }

      await fetchFlights();
      await fetchAllFlights();
    } catch (err) {
      console.error("Lỗi khi xóa chuyến bay:", err);
      alert(
        "Không thể xóa chuyến bay. Có thể chuyến bay đang được sử dụng trong Booking hoặc Ticket."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Flight Management
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Quản lý và theo dõi các chuyến bay trong hệ thống
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#2c94e9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <Plus size={18} />
          Thêm chuyến bay
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Tổng chuyến bay</p>
            <Plane className="text-[#2c94e9]" size={22} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {allFlights.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Đã lên lịch</p>
            <CalendarDays className="text-blue-600" size={22} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {scheduledCount}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Bị hoãn</p>
            <Clock className="text-yellow-600" size={22} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {delayedCount}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Đã hoàn thành</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {completedCount}
          </h2>
          <p className="mt-1 text-xs text-gray-400">
            {cancelledCount} chuyến đã hủy
          </p>
        </div>
      </div>

      {/* Flight table */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Danh sách chuyến bay
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Theo dõi thông tin và trạng thái các chuyến bay
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Tìm mã chuyến bay..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full text-sm outline-none sm:w-48"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-[#2c94e9]"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="scheduled">Đã lên lịch</option>
              <option value="delayed">Bị hoãn</option>
              <option value="cancelled">Đã hủy</option>
              <option value="completed">Hoàn thành</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Đang tải dữ liệu...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-500">{error}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Chuyến bay</th>
                  <th className="px-5 py-4">Hãng bay</th>
                  <th className="px-5 py-4">Hành trình</th>
                  <th className="px-5 py-4">Khởi hành</th>
                  <th className="px-5 py-4">Giờ đến</th>
                  <th className="px-5 py-4">Giá phổ thông</th>
                  <th className="px-5 py-4">Trạng thái</th>
                  <th className="px-5 py-4 text-center">Thao tác</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredFlights.map((flight) => {
                  const status = getStatus(flight.status);

                  return (
                    <tr
                      key={flight._id}
                      className="transition hover:bg-blue-50/40"
                    >
                      <td className="px-5 py-4">
                        <p className="font-bold text-gray-900">
                          {flight.flightNumber}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {flight.aircraftId?.aircraftCode || "Chưa có máy bay"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {flight.airlineId?.name || "Không xác định"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {flight.airlineId?.code || ""}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 font-semibold text-gray-800">
                          <span>{flight.departureAirportId?.code || "--"}</span>
                          <Plane size={14} className="text-[#2c94e9]" />
                          <span>{flight.arrivalAirportId?.code || "--"}</span>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                          {flight.departureAirportId?.city || "--"} -{" "}
                          {flight.arrivalAirportId?.city || "--"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {formatDateTime(flight.departureTime)}
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {formatDateTime(flight.arrivalTime)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {formatCurrency(flight.economyPrice)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => setSelectedFlight(flight)}
                            className="rounded-lg p-2 text-[#2c94e9] transition hover:bg-blue-100"
                            title="Xem chi tiết"
                          >
                            <Eye size={18} />
                          </button>

                          <button
                            onClick={() => openEditModal(flight)}
                            className="rounded-lg p-2 text-yellow-600 transition hover:bg-yellow-100"
                            title="Chỉnh sửa"
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            onClick={() => handleDelete(flight)}
                            className="rounded-lg p-2 text-red-500 transition hover:bg-red-100"
                            title="Xóa chuyến bay"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredFlights.length === 0 && (
              <div className="p-10 text-center text-gray-500">
                <Plane size={30} className="mx-auto mb-2 text-gray-300" />
                Không tìm thấy chuyến bay phù hợp.
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t px-5 py-4 sm:flex-row">
          <div className="text-sm text-gray-500">
            Tổng cộng {total} chuyến bay
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page <= 1 || loading}
              className="rounded-lg border px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Trang trước
            </button>

            <span className="text-sm text-gray-600">
              Trang {page} / {totalPages}
            </span>

            <button
              onClick={() =>
                setPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={page >= totalPages || loading}
              className="rounded-lg bg-[#2c94e9] px-4 py-2 text-sm text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Trang sau
            </button>
          </div>
        </div>
      </div>

      {/* Modal thêm / sửa chuyến bay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingFlight ? "Cập nhật chuyến bay" : "Thêm chuyến bay"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Nhập thông tin chuyến bay
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                title="Đóng"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Mã chuyến bay
                  </label>
                  <input
                    value={form.flightNumber}
                    onChange={(event) =>
                      handleFormChange("flightNumber", event.target.value)
                    }
                    placeholder="Ví dụ: VN201"
                    className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Hãng hàng không
                  </label>
                  <select
                    value={form.airlineId}
                    onChange={(event) =>
                      handleFormChange("airlineId", event.target.value)
                    }
                    className="w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  >
                    <option value="">Chọn hãng hàng không</option>
                    {airlines.map((airline) => (
                      <option key={airline._id} value={airline._id}>
                        {airline.name} ({airline.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Máy bay
                  </label>
                  <select
                    value={form.aircraftId}
                    onChange={(event) =>
                      handleFormChange("aircraftId", event.target.value)
                    }
                    disabled={!form.airlineId}
                    className="w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9] disabled:bg-gray-100"
                    required
                  >
                    <option value="">
                      {form.airlineId
                        ? "Chọn máy bay"
                        : "Vui lòng chọn hãng bay trước"}
                    </option>
                    {availableAircrafts.map((aircraft) => (
                      <option key={aircraft._id} value={aircraft._id}>
                        {aircraft.aircraftCode} - {aircraft.model}
                      </option>
                    ))}
                  </select>
                  {form.airlineId && availableAircrafts.length === 0 && (
                    <p className="mt-1 text-xs text-red-500">
                      Hãng bay này chưa có máy bay đang hoạt động.
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Trạng thái
                  </label>
                  <select
                    value={form.status}
                    onChange={(event) =>
                      handleFormChange("status", event.target.value)
                    }
                    className="w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  >
                    <option value="scheduled">Đã lên lịch</option>
                    <option value="delayed">Bị hoãn</option>
                    <option value="cancelled">Đã hủy</option>
                    <option value="completed">Hoàn thành</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Sân bay khởi hành
                  </label>
                  <select
                    value={form.departureAirportId}
                    onChange={(event) =>
                      handleFormChange("departureAirportId", event.target.value)
                    }
                    className="w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  >
                    <option value="">Chọn sân bay đi</option>
                    {airports.map((airport) => (
                      <option key={airport._id} value={airport._id}>
                        {airport.code} - {airport.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Sân bay đến
                  </label>
                  <select
                    value={form.arrivalAirportId}
                    onChange={(event) =>
                      handleFormChange("arrivalAirportId", event.target.value)
                    }
                    className="w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  >
                    <option value="">Chọn sân bay đến</option>
                    {airports.map((airport) => (
                      <option key={airport._id} value={airport._id}>
                        {airport.code} - {airport.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Thời gian khởi hành
                  </label>
                  <input
                    type="datetime-local"
                    value={form.departureTime}
                    onChange={(event) =>
                      handleFormChange("departureTime", event.target.value)
                    }
                    className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Thời gian đến
                  </label>
                  <input
                    type="datetime-local"
                    value={form.arrivalTime}
                    onChange={(event) =>
                      handleFormChange("arrivalTime", event.target.value)
                    }
                    className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Giá vé phổ thông (VNĐ)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.economyPrice}
                    onChange={(event) =>
                      handleFormChange("economyPrice", event.target.value)
                    }
                    placeholder="Ví dụ: 1500000"
                    className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Giá vé thương gia (VNĐ)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.businessPrice}
                    onChange={(event) =>
                      handleFormChange("businessPrice", event.target.value)
                    }
                    placeholder="Ví dụ: 3000000"
                    className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={saving}
                  className="rounded-lg border px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Hủy
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#2c94e9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-60"
                >
                  {saving
                    ? "Đang lưu..."
                    : editingFlight
                      ? "Lưu thay đổi"
                      : "Thêm chuyến bay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal xem chi tiết */}
      {selectedFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Chi tiết chuyến bay
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedFlight.flightNumber}
                </p>
              </div>

              <button
                onClick={() => setSelectedFlight(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                title="Đóng"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Trạng thái chuyến bay</p>
                  <span
                    className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      getStatus(selectedFlight.status).className
                    }`}
                  >
                    {getStatus(selectedFlight.status).label}
                  </span>
                </div>
                <Plane size={32} className="text-[#2c94e9]" />
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-500">Mã chuyến bay</p>
                  <p className="mt-1 font-bold">
                    {selectedFlight.flightNumber}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Hãng hàng không</p>
                  <p className="mt-1 font-semibold">
                    {selectedFlight.airlineId?.name || "--"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Máy bay</p>
                  <p className="mt-1 font-semibold">
                    {selectedFlight.aircraftId?.aircraftCode || "--"} -{" "}
                    {selectedFlight.aircraftId?.model || ""}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Mã hãng bay</p>
                  <p className="mt-1 font-semibold">
                    {selectedFlight.airlineId?.code || "--"}
                  </p>
                </div>
              </div>

              <section>
                <h3 className="mb-3 font-bold text-gray-900">Hành trình</h3>
                <div className="grid grid-cols-1 gap-4 rounded-xl border p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-gray-500">Điểm khởi hành</p>
                    <p className="mt-1 text-lg font-bold text-gray-900">
                      {selectedFlight.departureAirportId?.code || "--"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedFlight.departureAirportId?.city || ""}
                    </p>
                    <p className="mt-2 text-sm">
                      {formatDateTime(selectedFlight.departureTime)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Điểm đến</p>
                    <p className="mt-1 text-lg font-bold text-gray-900">
                      {selectedFlight.arrivalAirportId?.code || "--"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedFlight.arrivalAirportId?.city || ""}
                    </p>
                    <p className="mt-2 text-sm">
                      {formatDateTime(selectedFlight.arrivalTime)}
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="mb-3 font-bold text-gray-900">Giá vé</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border p-4">
                    <p className="text-sm text-gray-500">Phổ thông</p>
                    <p className="mt-2 font-bold text-[#2c94e9]">
                      {formatCurrency(selectedFlight.economyPrice)}
                    </p>
                  </div>
                  <div className="rounded-xl border p-4">
                    <p className="text-sm text-gray-500">Thương gia</p>
                    <p className="mt-2 font-bold text-[#2c94e9]">
                      {formatCurrency(selectedFlight.businessPrice)}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FlightList;
