
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import {
  getAircrafts,
  createAircraft,
  updateAircraft,
  deleteAircraft,
  type Aircraft,
  type AircraftPayload,
} from "../../services/aircraft.service";

import {
  getAirlines,
  type Airline,
} from "../../services/airline.service";

const AircraftList = () => {
  const [aircrafts, setAircrafts] = useState<Aircraft[]>([]);
  const [airlines, setAirlines] = useState<Airline[]>([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [airlineFilter, setAirlineFilter] = useState("all");

  const [showModal, setShowModal] = useState(false);
  const [editingAircraft, setEditingAircraft] =
    useState<Aircraft | null>(null);

  const [formData, setFormData] = useState({
    aircraftCode: "",
    model: "",
    manufacturer: "",
    airlineId: "",
    economy: "",
    business: "",
    status: "active" as "active" | "inactive",
  });

  // Lấy danh sách máy bay và hãng hàng không
  const fetchData = async () => {
    try {
      setLoading(true);

      const [aircraftData, airlineData] = await Promise.all([
        getAircrafts(),
        getAirlines(),
      ]);

      setAircrafts(aircraftData);
      setAirlines(airlineData);
    } catch (error) {
      console.error("Lỗi lấy dữ liệu:", error);
      alert("Không thể tải dữ liệu máy bay!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Tìm kiếm và lọc máy bay
  const filteredAircrafts = useMemo(() => {
    return aircrafts.filter((aircraft) => {
      const keyword = search.toLowerCase();

      const matchSearch =
        aircraft.aircraftCode.toLowerCase().includes(keyword) ||
        aircraft.model.toLowerCase().includes(keyword) ||
        aircraft.manufacturer.toLowerCase().includes(keyword);

      const matchAirline =
        airlineFilter === "all" ||
        aircraft.airlineId?._id === airlineFilter;

      return matchSearch && matchAirline;
    });
  }, [aircrafts, search, airlineFilter]);

  // Mở form thêm máy bay
  const handleAdd = () => {
    setEditingAircraft(null);

    setFormData({
      aircraftCode: "",
      model: "",
      manufacturer: "",
      airlineId: airlines[0]?._id || "",
      economy: "",
      business: "",
      status: "active",
    });

    setShowModal(true);
  };

  // Mở form chỉnh sửa
  const handleEdit = (aircraft: Aircraft) => {
    setEditingAircraft(aircraft);

    setFormData({
      aircraftCode: aircraft.aircraftCode,
      model: aircraft.model,
      manufacturer: aircraft.manufacturer,
      airlineId: aircraft.airlineId?._id || "",
      economy: String(aircraft.seatConfiguration.economy),
      business: String(aircraft.seatConfiguration.business),
      status: aircraft.status,
    });

    setShowModal(true);
  };

  // Thêm hoặc cập nhật máy bay
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const economy = Number(formData.economy);
    const business = Number(formData.business);

    if (!formData.airlineId) {
      alert("Vui lòng chọn hãng hàng không!");
      return;
    }

    if (
      !Number.isInteger(economy) ||
      !Number.isInteger(business) ||
      economy < 0 ||
      business < 0 ||
      economy + business <= 0
    ) {
      alert("Số ghế phải là số nguyên không âm và tổng số ghế phải lớn hơn 0!");
      return;
    }

    const payload: AircraftPayload = {
      aircraftCode: formData.aircraftCode.trim().toUpperCase(),
      model: formData.model.trim(),
      manufacturer: formData.manufacturer.trim(),
      airlineId: formData.airlineId,
      totalSeats: economy + business,
      seatConfiguration: {
        economy,
        business,
      },
      status: formData.status,
    };

    try {
      if (editingAircraft) {
        await updateAircraft(editingAircraft._id, payload);
        alert("Cập nhật máy bay thành công!");
      } else {
        await createAircraft(payload);
        alert("Thêm máy bay thành công!");
      }

      setShowModal(false);
      setEditingAircraft(null);
      await fetchData();
    } catch (error) {
      console.error("Lỗi lưu máy bay:", error);
      alert("Không thể lưu máy bay. Vui lòng kiểm tra dữ liệu!");
    }
  };

  // Xóa máy bay
  const handleDelete = async (aircraft: Aircraft) => {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa máy bay ${aircraft.aircraftCode}?`
    );

    if (!confirmed) return;

    try {
      await deleteAircraft(aircraft._id);
      alert("Xóa máy bay thành công!");
      await fetchData();
    } catch (error) {
      console.error("Lỗi xóa máy bay:", error);
      alert("Không thể xóa máy bay!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Aircraft Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Quản lý thông tin máy bay
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#2c94e9] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-600"
        >
          <Plus size={18} />
          Thêm máy bay
        </button>
      </div>

      {/* Thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Tổng số máy bay</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {aircrafts.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Đang hoạt động</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {aircrafts.filter((item) => item.status === "active").length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Ngừng hoạt động</p>
          <p className="mt-2 text-2xl font-bold text-red-500">
            {aircrafts.filter((item) => item.status === "inactive").length}
          </p>
        </div>
      </div>

      {/* Bảng danh sách */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-gray-200 p-5 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã máy bay, model, nhà sản xuất..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#2c94e9]"
            />
          </div>

          <select
            value={airlineFilter}
            onChange={(e) => setAirlineFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
          >
            <option value="all">Tất cả hãng hàng không</option>
            {airlines.map((airline) => (
              <option key={airline._id} value={airline._id}>
                {airline.name}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Đang tải dữ liệu...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">STT</th>
                  <th className="px-5 py-4 font-semibold">Mã máy bay</th>
                  <th className="px-5 py-4 font-semibold">Model</th>
                  <th className="px-5 py-4 font-semibold">Nhà sản xuất</th>
                  <th className="px-5 py-4 font-semibold">Hãng hàng không</th>
                  <th className="px-5 py-4 font-semibold">Số ghế</th>
                  <th className="px-5 py-4 font-semibold">Trạng thái</th>
                  <th className="px-5 py-4 text-center font-semibold">Thao tác</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredAircrafts.map((aircraft, index) => (
                  <tr key={aircraft._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 text-gray-500">{index + 1}</td>

                    <td className="px-5 py-4 font-semibold text-gray-900">
                      {aircraft.aircraftCode}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {aircraft.model}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {aircraft.manufacturer}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {aircraft.airlineId?.name || "Chưa xác định"}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      <div>{aircraft.totalSeats} ghế</div>
                      <div className="mt-1 text-xs text-gray-400">
                        Economy: {aircraft.seatConfiguration.economy} / Business: {aircraft.seatConfiguration.business}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                          aircraft.status === "active"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {aircraft.status === "active"
                          ? "Hoạt động"
                          : "Ngừng hoạt động"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(aircraft)}
                          title="Chỉnh sửa"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(aircraft)}
                          title="Xóa"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAircrafts.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-10 text-center text-gray-500">
                      Không tìm thấy máy bay nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-gray-200 px-5 py-4 text-sm text-gray-500">
          Hiển thị {filteredAircrafts.length} / {aircrafts.length} máy bay
        </div>
      </div>

      {/* Modal thêm / sửa */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editingAircraft ? "Chỉnh sửa máy bay" : "Thêm máy bay"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Mã máy bay
                </label>
                <input
                  type="text"
                  value={formData.aircraftCode}
                  onChange={(e) =>
                    setFormData({ ...formData, aircraftCode: e.target.value })
                  }
                  placeholder="Ví dụ: VN-A321"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Model máy bay
                </label>
                <input
                  type="text"
                  value={formData.model}
                  onChange={(e) =>
                    setFormData({ ...formData, model: e.target.value })
                  }
                  placeholder="Ví dụ: A321"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Nhà sản xuất
                </label>
                <input
                  type="text"
                  value={formData.manufacturer}
                  onChange={(e) =>
                    setFormData({ ...formData, manufacturer: e.target.value })
                  }
                  placeholder="Ví dụ: Airbus"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Hãng hàng không
                </label>
                <select
                  value={formData.airlineId}
                  onChange={(e) =>
                    setFormData({ ...formData, airlineId: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                >
                  <option value="">-- Chọn hãng hàng không --</option>
                  {airlines.map((airline) => (
                    <option key={airline._id} value={airline._id}>
                      {airline.name} ({airline.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Ghế Economy
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.economy}
                    onChange={(e) =>
                      setFormData({ ...formData, economy: e.target.value })
                    }
                    placeholder="168"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Ghế Business
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.business}
                    onChange={(e) =>
                      setFormData({ ...formData, business: e.target.value })
                    }
                    placeholder="12"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Trạng thái
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as "active" | "inactive",
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                >
                  <option value="active">Hoạt động</option>
                  <option value="inactive">Ngừng hoạt động</option>
                </select>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                Tổng số ghế:{" "}
                {(Number(formData.economy) || 0) +
                  (Number(formData.business) || 0)}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Hủy
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#2c94e9] px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-600"
                >
                  {editingAircraft ? "Lưu thay đổi" : "Thêm máy bay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AircraftList;
