
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  MapPin,
  X,
} from "lucide-react";

import {
  getAirports,
  createAirport,
  updateAirport,
  deleteAirport,
  type Airport,
  type AirportPayload,
} from "../../services/airport.service";

const AirportList = () => {
  const [airports, setAirports] = useState<Airport[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingAirport, setEditingAirport] =
    useState<Airport | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    city: "",
    country: "",
  });

  // Lấy danh sách sân bay
  const fetchAirports = async () => {
    try {
      setLoading(true);
      const data = await getAirports();
      setAirports(data);
    } catch (error) {
      console.error("Lỗi lấy danh sách sân bay:", error);
      alert("Không thể tải danh sách sân bay!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAirports();
  }, []);

  // Tìm kiếm sân bay
  const filteredAirports = useMemo(() => {
    return airports.filter((airport) => {
      const keyword = search.toLowerCase();

      return (
        airport.name.toLowerCase().includes(keyword) ||
        airport.code.toLowerCase().includes(keyword) ||
        airport.city.toLowerCase().includes(keyword)
      );
    });
  }, [airports, search]);

  // Mở form thêm sân bay
  const handleAdd = () => {
    setEditingAirport(null);
    setFormData({
      name: "",
      code: "",
      city: "",
      country: "",
    });
    setShowModal(true);
  };

  // Mở form chỉnh sửa
  const handleEdit = (airport: Airport) => {
    setEditingAirport(airport);

    setFormData({
      name: airport.name,
      code: airport.code,
      city: airport.city,
      country: airport.country || "",
    });

    setShowModal(true);
  };

  // Thêm hoặc cập nhật sân bay
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.code.trim() ||
      !formData.city.trim() ||
      !formData.country.trim()
    ) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const payload: AirportPayload = {
      name: formData.name.trim(),
      code: formData.code.trim().toUpperCase(),
      city: formData.city.trim(),
      country: formData.country.trim(),
    };

    try {
      if (editingAirport) {
        await updateAirport(editingAirport._id, payload);
        alert("Cập nhật sân bay thành công!");
      } else {
        await createAirport(payload);
        alert("Thêm sân bay thành công!");
      }

      setShowModal(false);
      setEditingAirport(null);
      setFormData({ name: "", code: "", city: "", country: "", });

      await fetchAirports();
    } catch (error) {
      console.error("Lỗi lưu sân bay:", error);
      alert("Không thể lưu sân bay. Hãy kiểm tra mã sân bay có bị trùng không!");
    }
  };

  // Xóa sân bay
  const handleDelete = async (airport: Airport) => {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa sân bay ${airport.name}?`
    );

    if (!confirmed) return;

    try {
      await deleteAirport(airport._id);
      alert("Xóa sân bay thành công!");
      await fetchAirports();
    } catch (error) {
      console.error("Lỗi xóa sân bay:", error);
      alert("Không thể xóa sân bay!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Airport Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Quản lý thông tin các sân bay
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#2c94e9] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-600"
        >
          <Plus size={18} />
          Thêm sân bay
        </button>
      </div>

      {/* Thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Tổng số sân bay</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {airports.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Kết quả tìm kiếm</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {filteredAirports.length}
          </p>
        </div>
      </div>

      {/* Bảng danh sách */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên, mã hoặc thành phố..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#2c94e9] focus:ring-2 focus:ring-blue-100"
            />
          </div>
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
                  <th className="px-5 py-4 font-semibold">Tên sân bay</th>
                  <th className="px-5 py-4 font-semibold">Mã sân bay</th>
                  <th className="px-5 py-4 font-semibold">Thành phố</th>
                  <th className="px-5 py-4 font-semibold">Quốc gia</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Thao tác
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredAirports.map((airport, index) => (
                  <tr key={airport._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4 font-medium text-gray-900">
                      <div className="flex items-center gap-2">
                        <MapPin size={17} className="text-[#2c94e9]" />
                        {airport.name}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-blue-50 px-3 py-1 font-medium text-[#2c94e9]">
                        {airport.code}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {airport.city}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {airport.country || "-"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(airport)}
                          title="Chỉnh sửa"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(airport)}
                          title="Xóa"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAirports.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      Không tìm thấy sân bay nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-gray-200 px-5 py-4 text-sm text-gray-500">
          Hiển thị {filteredAirports.length} / {airports.length} sân bay
        </div>
      </div>

      {/* Modal thêm / sửa */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editingAirport ? "Chỉnh sửa sân bay" : "Thêm sân bay"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Tên sân bay
                </label>

                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Ví dụ: Noi Bai International Airport"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Mã sân bay
                </label>

                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  placeholder="Ví dụ: HAN"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm uppercase outline-none focus:border-[#2c94e9]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Thành phố
                </label>

                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  placeholder="Ví dụ: Ha Noi"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Quốc gia
                </label>

                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) =>
                    setFormData({ ...formData, country: e.target.value })
                  }
                  placeholder="Ví dụ: Vietnam"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                />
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
                  {editingAirport ? "Lưu thay đổi" : "Thêm sân bay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AirportList;
