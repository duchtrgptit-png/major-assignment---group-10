const BASE = (import.meta.env.VITE_API_URL ?? "http://localhost:5000")
  .replace(/\/api\/?$/, "")
  .replace(/\/+$/, "");
// Đổi tên key nếu trang đăng nhập của nhóm lưu token ở key khác
export const getToken = () => localStorage.getItem("token");

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message ?? "Có lỗi xảy ra, vui lòng thử lại");
  return (json.data ?? json) as T;
}

export const vnd = (n: number) => n.toLocaleString("vi-VN") + " ₫";
export const hm = (s: string) =>
  new Date(s).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
export const day = (s: string) => new Date(s).toLocaleDateString("vi-VN");
export const duration = (a: string, b: string) => {
  const m = Math.round((+new Date(b) - +new Date(a)) / 60000);
  return `${Math.floor(m / 60)}h ${m % 60}m`;
};
