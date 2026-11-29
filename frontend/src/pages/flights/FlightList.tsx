import { createFlight } from "../../services/flight.service";
import { useEffect, useMemo, useState } from "react";
import { Search, Plane, Clock, CheckCircle, XCircle } from "lucide-react";
import { useFlightStore } from "../../stores/flight.store";
import {
  getAircrafts,
  type Aircraft,
} from "../../services/aircraft.service";
import {
  getAirlines,
  type Airline,
} from "../../services/airline.service";
import {
  getAirports,
  type Airport,
} from "../../services/airport.service";
function FlightList() {
  const {
    flights,
    loading,
    error,
    fetchFlights,
  } = useFlightStore();



  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [aircrafts, setAircrafts] = useState<Aircraft[]>([]);
  const [airlines, setAirlines] = useState<Airline[]>([]);
  const [airports, setAirports] = useState<Airport[]>([]);
// Lưu ID hãng hàng không đang được chọn
const [selectedAirlineId, setSelectedAirlineId] = useState("");
  useEffect(() => {
    fetchFlights();
  }, [fetchFlights]);

const [formData, setFormData] = useState({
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
});


useEffect(() => {
  const fetchAircrafts = async () => {
    try {
      const data = await getAircrafts();
      setAircrafts(data);
    } catch (error) {
      console.error("Không thể tải danh sách máy bay:", error);
    }
  };

  fetchAircrafts();
}, []);


useEffect(() => {
  const fetchAirlines = async () => {
    try {
      const data = await getAirlines();
      setAirlines(data);
    } catch (error) {
      console.error("Không thể tải danh sách hãng bay:", error);
    }
  };

  fetchAirlines();
}, []);

useEffect(() => {
  const fetchAirports = async () => {
    try {
      const data = await getAirports();
      setAirports(data);
    } catch (error) {
      console.error("Không thể tải danh sách sân bay:", error);
    }
  };

  fetchAirports();
}, []);

const handleFormChange = (
  field: keyof typeof formData,
  value: string
) => {
  setFormData((prev) => ({
    ...prev,
    [field]: value,
  }));
};
const handleSubmit = async () => {
  try {
    // Kiểm tra các trường bắt buộc
    if (
      !formData.flightNumber ||
      !formData.airlineId ||
      !formData.aircraftId ||
      !formData.departureAirportId ||
      !formData.arrivalAirportId ||
      !formData.departureTime ||
      !formData.arrivalTime ||
      !formData.economyPrice ||
      !formData.businessPrice
    ) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    // Kiểm tra sân bay đi và đến
    if (formData.departureAirportId === formData.arrivalAirportId) {
      alert("Sân bay đi và sân bay đến không được trùng nhau!");
      return;
    }

    // Kiểm tra thời gian
    if (
      new Date(formData.arrivalTime) <=
      new Date(formData.departureTime)
    ) {
      alert("Thời gian đến phải sau thời gian khởi hành!");
      return;
    }

    // Chuẩn bị dữ liệu gửi lên Backend
    const payload = {
      ...formData,
      departureTime: new Date(formData.departureTime).toISOString(),
      arrivalTime: new Date(formData.arrivalTime).toISOString(),
      economyPrice: Number(formData.economyPrice),
      businessPrice: Number(formData.businessPrice),
      status: formData.status as
        | "scheduled"
        | "delayed"
        | "cancelled"
        | "completed",
    };

    // Gọi API tạo chuyến bay
    await createFlight(payload);

    alert("Thêm chuyến bay thành công!");

    // Đóng modal và tải lại danh sách
    setShowCreateModal(false);
    await fetchFlights();

    // Reset form
    setFormData({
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
    });

    setSelectedAirlineId("");
  } catch (error) {
    console.error("Lỗi khi tạo chuyến bay:", error);
    alert("Không thể tạo chuyến bay. Vui lòng kiểm tra lại thông tin!");
  }
};


const filteredAircrafts = aircrafts.filter(
  (aircraft) =>
    aircraft.airlineId._id === selectedAirlineId
);


  // Lọc chuyến bay theo mã và trạng thái
  const filteredFlights = useMemo(() => {
    return flights.filter((flight) => {
      const matchSearch = flight.flightNumber
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchStatus =
        statusFilter === "all" ||
        flight.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [flights, search, statusFilter]);

  const scheduledCount = flights.filter(
    (flight) => flight.status === "scheduled"
  ).length;

  const delayedCount = flights.filter(
    (flight) => flight.status === "delayed"
  ).length;

  const cancelledCount = flights.filter(
    (flight) => flight.status === "cancelled"
  ).length;

  const getStatus = (status: string) => {
    switch (status) {
      case "scheduled":
        return {
          label: "Đã lên lịch",
          className: "bg-blue-100 text-[#2c94e9]",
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
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      {/* Header */}
      
<div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
  <div>
    <h1 className="text-2xl font-bold text-gray-900">
      Flight Management
    </h1>
    <p className="mt-1 text-sm text-gray-600">
      Quản lý và theo dõi các chuyến bay
    </p>
  </div>

  <button
    onClick={() => setShowCreateModal(true)}
    className="flex items-center justify-center gap-2 rounded-lg bg-[#2c94e9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
  >
    <span className="text-lg">+</span>
    Thêm chuyến bay
  </button>
</div>


      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Tổng chuyến bay</p>
            <Plane className="text-[#2c94e9]" size={22} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {flights.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Đã lên lịch</p>
            <Clock className="text-[#2c94e9]" size={22} />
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
            <p className="text-sm text-gray-500">Đã hủy</p>
            <XCircle className="text-red-500" size={22} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {cancelledCount}
          </h2>
        </div>
      </div>

      {/* Flight table */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">

        <div className="flex flex-col gap-4 border-b p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Danh sách chuyến bay
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Quản lý thông tin các chuyến bay trong hệ thống
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* Search */}
            <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Tìm mã chuyến bay..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-sm outline-none sm:w-48"
              />
            </div>

            {/* Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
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
          <div className="p-10 text-center text-red-500">
            {error}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Chuyến bay</th>
                  <th className="px-5 py-4">Tuyến bay</th>
                  <th className="px-5 py-4">Khởi hành</th>
                  <th className="px-5 py-4">Giá vé</th>
                  <th className="px-5 py-4">Trạng thái</th>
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
                          {flight.airlineId.name}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="font-semibold text-gray-800">
                          {flight.departureAirportId.code}
                          <span className="mx-2 text-[#2c94e9]">→</span>
                          {flight.arrivalAirportId.code}
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                          {flight.departureAirportId.city} - {flight.arrivalAirportId.city}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {new Date(flight.departureTime).toLocaleString("vi-VN")}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {flight.economyPrice.toLocaleString("vi-VN")} VNĐ
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Thương gia: {flight.businessPrice.toLocaleString("vi-VN")} VNĐ
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredFlights.length === 0 && (
              <div className="p-10 text-center text-gray-500">
                <CheckCircle size={30} className="mx-auto mb-2 text-gray-300" />
                Không tìm thấy chuyến bay phù hợp.
              </div>
            )}
          </div>
        )}

        <div className="border-t px-5 py-4 text-sm text-gray-500">
          Hiển thị {filteredFlights.length} / {flights.length} chuyến bay
        </div>
      </div>
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Thêm chuyến bay
              </h2>

              <button
                onClick={() => setShowCreateModal(false)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                ×
              </button>
            </div>

            
            
            <div className="space-y-4">

              {/* Mã chuyến bay */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Mã chuyến bay
                </label>

                <input
                  type="text"
                  value={formData.flightNumber}
                  onChange={(e) =>
                    handleFormChange("flightNumber", e.target.value)
                  }
                  placeholder="Ví dụ: VN202"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
                />
              </div>

              {/* Hãng hàng không */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Hãng hàng không
                </label>

                <select
                  value={formData.airlineId}
                  onChange={(e) => {
                    const airlineId = e.target.value;

                    setSelectedAirlineId(airlineId);

                    setFormData((prev) => ({
                      ...prev,
                      airlineId,
                      aircraftId: "",
                    }));
                  }}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
                >
                  <option value="">Chọn hãng hàng không</option>

                  {airlines.map((airline) => (
                    <option key={airline._id} value={airline._id}>
                      {airline.name} ({airline.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* Máy bay */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Máy bay
                </label>

                <select
                  value={formData.aircraftId}
                  onChange={(e) =>
                    handleFormChange("aircraftId", e.target.value)
                  }
                  disabled={!selectedAirlineId}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9] disabled:bg-gray-100"
                >
                  <option value="">Chọn máy bay</option>

                  {filteredAircrafts.map((aircraft) => (
                    <option key={aircraft._id} value={aircraft._id}>
                      {aircraft.aircraftCode} - {aircraft.model}
                    </option>
                  ))}
                </select>
              </div>

            {/* Sân bay khởi hành */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Sân bay khởi hành
              </label>

              <select
                value={formData.departureAirportId}
                onChange={(e) =>
                  handleFormChange("departureAirportId", e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
              >
                <option value="">Chọn sân bay khởi hành</option>

                {airports.map((airport) => (
                  <option key={airport._id} value={airport._id}>
                    {airport.code} - {airport.name} ({airport.city})
                  </option>
                ))}
              </select>
            </div>

            {/* Sân bay đến */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Sân bay đến
              </label>

              <select
                value={formData.arrivalAirportId}
                onChange={(e) =>
                  handleFormChange("arrivalAirportId", e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
              >
                <option value="">Chọn sân bay đến</option>

                {airports.map((airport) => (
                  <option
                    key={airport._id}
                    value={airport._id}
                    disabled={airport._id === formData.departureAirportId}
                  >
                    {airport.code} - {airport.name} ({airport.city})
                  </option>
                ))}
              </select>
            </div>


            {/* Thời gian khởi hành */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Thời gian khởi hành
              </label>

              <input
                type="datetime-local"
                value={formData.departureTime}
                onChange={(e) =>
                  handleFormChange("departureTime", e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
              />
            </div>

            {/* Thời gian đến */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Thời gian đến
              </label>

              <input
                type="datetime-local"
                value={formData.arrivalTime}
                onChange={(e) =>
                  handleFormChange("arrivalTime", e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
              />
            </div>


            {/* Giá vé phổ thông */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Giá vé phổ thông (VND)
              </label>

              <input
                type="number"
                min="0"
                value={formData.economyPrice}
                onChange={(e) =>
                  handleFormChange("economyPrice", e.target.value)
                }
                placeholder="Ví dụ: 1500000"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
              />
            </div>

            {/* Giá vé thương gia */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Giá vé thương gia (VND)
              </label>

              <input
                type="number"
                min="0"
                value={formData.businessPrice}
                onChange={(e) =>
                  handleFormChange("businessPrice", e.target.value)
                }
                placeholder="Ví dụ: 3500000"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
              />
            </div>


            {/* Trạng thái chuyến bay */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Trạng thái chuyến bay
              </label>

              <select
                value={formData.status}
                onChange={(e) =>
                  handleFormChange("status", e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#2c94e9]"
              >
                <option value="scheduled">Đã lên lịch</option>
                <option value="delayed">Bị hoãn</option>
                <option value="cancelled">Đã hủy</option>
                <option value="completed">Đã hoàn thành</option>
              </select>
            </div>





            </div>



            <div className="mt-6 flex justify-end gap-3">
              {/* Nút đóng */}
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-100"
              >
                Đóng
              </button>

              {/* Nút lưu */}
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-lg bg-[#2c94e9] px-5 py-2 text-white hover:bg-blue-600"
              >
                Lưu chuyến bay
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default FlightList;
