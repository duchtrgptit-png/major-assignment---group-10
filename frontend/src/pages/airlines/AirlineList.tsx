
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Plane,
  X,
} from "lucide-react";

import {
  getAirlines,
  createAirline,
  updateAirline,
  deleteAirline,
  type Airline,
} from "../../services/airline.service";

const AirlineList = () => {
  const [airlines, setAirlines] = useState<Airline[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingAirline, setEditingAirline] =
    useState<Airline | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
  });

  // Lấy danh sách hãng hàng không
  const fetchAirlines = async () => {
    try {
      setLoading(true);
      const data = await getAirlines();
      setAirlines(data);
    } catch (error) {
      console.error("Lỗi lấy danh sách hãng hàng không:", error);
      alert("Không thể tải danh sách hãng hàng không!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAirlines();
  }, []);

  // Tìm kiếm hãng hàng không
  const filteredAirlines = useMemo(() => {
    return airlines.filter((airline) => {
      const keyword = search.toLowerCase();

      return (
        airline.name.toLowerCase().includes(keyword) ||
        airline.code.toLowerCase().includes(keyword)
      );
    });
  }, [airlines, search]);

  // Mở form thêm mới
  const handleAdd = () => {
    setEditingAirline(null);
    setFormData({ name: "", code: "" });
    setShowModal(true);
  };

  // Mở form chỉnh sửa
  const handleEdit = (airline: Airline) => {
    setEditingAirline(airline);
    setFormData({
      name: airline.name,
      code: airline.code,
    });
    setShowModal(true);
  };

  // Thêm hoặc cập nhật hãng
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.code.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      if (editingAirline) {
        await updateAirline(editingAirline._id, {
          name: formData.name.trim(),
          code: formData.code.trim().toUpperCase(),
        });

        alert("Cập nhật hãng hàng không thành công!");
      } else {
        await createAirline({
          name: formData.name.trim(),
          code: formData.code.trim().toUpperCase(),
        });

        alert("Thêm hãng hàng không thành công!");
      }

      setShowModal(false);
      setEditingAirline(null);
      setFormData({ name: "", code: "" });
      await fetchAirlines();
    } catch (error) {
      console.error("Lỗi lưu hãng hàng không:", error);
      alert("Không thể lưu hãng hàng không. Hãy kiểm tra mã hãng có bị trùng không!");
    }
  };

  // Xóa hãng hàng không
  const handleDelete = async (airline: Airline) => {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa hãng ${airline.name}?`
    );

    if (!confirmed) return;

    try {
      await deleteAirline(airline._id);
      alert("Xóa hãng hàng không thành công!");
      await fetchAirlines();
    } catch (error) {
      console.error("Lỗi xóa hãng hàng không:", error);
      alert("Không thể xóa hãng hàng không!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Airline Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Quản lý thông tin các hãng hàng không
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#2c94e9] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-600"
        >
          <Plus size={18} />
          Thêm hãng hàng không
        </button>
      </div>

      {/* Thống kê */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tổng số hãng</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">
                {airlines.length}
              </p>
            </div>
            <div className="rounded-lg bg-blue-50 p-3 text-[#2c94e9]">
              <Plane size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Kết quả tìm kiếm</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {filteredAirlines.length}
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
              placeholder="Tìm theo tên hoặc mã hãng..."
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
                  <th className="px-5 py-4 font-semibold">
                    Tên hãng hàng không
                  </th>
                  <th className="px-5 py-4 font-semibold">Mã hãng</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Thao tác
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredAirlines.map((airline, index) => (
                  <tr
                    key={airline._id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4 font-medium text-gray-900">
                      {airline.name}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-blue-50 px-3 py-1 font-medium text-[#2c94e9]">
                        {airline.code}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(airline)}
                          title="Chỉnh sửa"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(airline)}
                          title="Xóa"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAirlines.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      Không tìm thấy hãng hàng không nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-gray-200 px-5 py-4 text-sm text-gray-500">
          Hiển thị {filteredAirlines.length} / {airlines.length} hãng hàng không
        </div>
      </div>

      {/* Modal thêm / sửa */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editingAirline ? "Chỉnh sửa hãng" : "Thêm hãng hàng không"}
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
                  Tên hãng hàng không
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Ví dụ: Vietnam Airlines"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#2c94e9]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Mã hãng hàng không
                </label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  placeholder="Ví dụ: VNA"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm uppercase outline-none focus:border-[#2c94e9]"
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
                  {editingAirline ? "Lưu thay đổi" : "Thêm hãng"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AirlineList;
