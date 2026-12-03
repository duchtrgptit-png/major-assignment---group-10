import "./theme.css";
import "./home.css";
import "./search.css";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeftRight, CalendarDays, Plane, Search } from "lucide-react";
import { api, vnd, hm, duration } from "../api";
import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter";

/* ===================== Kiểu dữ liệu + adapter ===================== */
type Cabin = "economy" | "business";
type SortKey = "price" | "duration" | "departure";

interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  from: string;
  to: string;
  departure: string; // ISO
  arrival: string; // ISO
  price: number; // VND / khách
  seatsLeft?: number;
}

/** Map 1 chuyến bay từ API (đúng theo types.ts của nhóm) sang Flight dùng cho trang này. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeFlight(raw: any, cabin: Cabin): Flight {
  const price = cabin === "business" ? raw.businessPrice : raw.economyPrice;
  return {
    id: String(raw._id ?? raw.id),
    flightNumber: raw.flightNumber ?? "",
    airline: raw.airlineId?.name ?? raw.airline?.name ?? "Hãng bay",
    from: raw.departureAirportId?.code ?? raw.from ?? "",
    to: raw.arrivalAirportId?.code ?? raw.to ?? "",
    departure: raw.departureTime,
    arrival: raw.arrivalTime,
    price: Number(price ?? raw.price ?? 0),
    seatsLeft: raw.availableSeats ?? raw.seatsLeft,
  };
}

async function fetchFlights(query: string, cabin: Cabin): Promise<Flight[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await api<any>(`/flights/search?${query}`);
  const list = Array.isArray(data) ? data : (data.flights ?? data.items ?? []);
  return list.map((r: unknown) => normalizeFlight(r, cabin));
}

/** Dữ liệu mẫu để xem giao diện khi backend chưa sẵn sàng: thêm ?demo=1 vào URL (chỉ chạy ở môi trường dev). */
function makeDemo(
  from: string,
  to: string,
  date: string,
  cabin: Cabin,
): Flight[] {
  const rows: [string, string, number, number, number, number][] = [
    ["Vietnam Airlines", "VN", 6, 15, 125, 1890000],
    ["VietJet Air", "VJ", 7, 40, 130, 1250000],
    ["Bamboo Airways", "QH", 9, 5, 125, 1620000],
    ["Vietnam Airlines", "VN", 12, 30, 125, 2050000],
    ["VietJet Air", "VJ", 15, 20, 135, 1190000],
    ["Vietravel Airlines", "VU", 18, 45, 130, 1480000],
    ["Bamboo Airways", "QH", 21, 10, 125, 1390000],
  ];
  return rows.map(([airline, code, h, m, dur, price], i) => {
    const dep = new Date(`${date}T00:00:00`);
    dep.setHours(h, m);
    const arr = new Date(dep.getTime() + dur * 60000);
    return {
      id: `demo-${i}`,
      flightNumber: `${code}${200 + i * 37}`,
      airline,
      from,
      to,
      departure: dep.toISOString(),
      arrival: arr.toISOString(),
      price:
        cabin === "business" ? Math.round((price * 2.4) / 1000) * 1000 : price,
      seatsLeft: i % 3 === 0 ? 4 : undefined,
    };
  });
}

/* ============================= Hằng số ============================= */
const AIRPORTS = [
  { code: "SGN", city: "Hồ Chí Minh" },
  { code: "HAN", city: "Hà Nội" },
  { code: "DAD", city: "Đà Nẵng" },
  { code: "PQC", city: "Phú Quốc" },
  { code: "CXR", city: "Nha Trang" },
];
const cityOf = (code: string) =>
  AIRPORTS.find((a) => a.code === code)?.city ?? code;

/** Trang chủ gửi "Hà Nội (HAN)" lên URL; hàm này lấy ra mã "HAN". */
function codeOf(value: string | null, fallback: string) {
  if (!value) return fallback;
  const m = value.match(/\(([A-Za-z]{3})\)/);
  const code = (m ? m[1] : value).trim().toUpperCase();
  return AIRPORTS.some((a) => a.code === code) ? code : fallback;
}

const DEFAULT_AIRLINES = [
  "Vietnam Airlines",
  "VietJet Air",
  "Bamboo Airways",
  "Vietravel Airlines",
];

const BUCKETS = [
  { id: "dawn", label: "Sáng sớm", range: "00:00 – 06:00", from: 0, to: 6 },
  {
    id: "morning",
    label: "Buổi sáng",
    range: "06:00 – 12:00",
    from: 6,
    to: 12,
  },
  {
    id: "afternoon",
    label: "Buổi chiều",
    range: "12:00 – 18:00",
    from: 12,
    to: 18,
  },
  {
    id: "evening",
    label: "Buổi tối",
    range: "18:00 – 24:00",
    from: 18,
    to: 24,
  },
] as const;

const SORTS: [SortKey, string][] = [
  ["price", "Giá thấp nhất"],
  ["duration", "Bay nhanh nhất"],
  ["departure", "Khởi hành sớm nhất"],
];

/* ============================= Tiện ích ============================= */
const pad = (n: number) => String(n).padStart(2, "0");
const toInputDate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const viDate = (iso: string) => iso.split("-").reverse().join("/");
const shiftDate = (iso: string, days: number) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return toInputDate(d);
};
const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
const minutesBetween = (a: string, b: string) =>
  Math.max(
    0,
    Math.round((new Date(b).getTime() - new Date(a).getTime()) / 60000),
  );

/* ============================== Trang ============================== */
export default function FlightSearchPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const today = toInputDate(new Date());

  // Giá trị đang tìm (đọc từ URL, tự sửa nếu sai)
  const from = codeOf(params.get("from"), "HAN");
  const to = codeOf(params.get("to"), "SGN");
  const rawDate = params.get("date") || today;
  const date = rawDate < today ? today : rawDate;
  const dateAdjusted = rawDate < today;
  const cabin: Cabin =
    params.get("class") === "business" ? "business" : "economy";
  const pax = Math.min(9, Math.max(1, Number(params.get("pax")) || 1));
  const demo = import.meta.env.DEV && params.get("demo") === "1";

  // Form chỉnh sửa
  const [form, setForm] = useState({ from, to, date, pax, cabin });
  useEffect(
    () => setForm({ from, to, date, pax, cabin }),
    [from, to, date, pax, cabin],
  );

  // Dữ liệu
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const query = new URLSearchParams({
    from,
    to,
    date,
    pax: String(pax),
    class: cabin,
  }).toString();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    const job = demo
      ? Promise.resolve(makeDemo(from, to, date, cabin))
      : fetchFlights(query, cabin);
    job
      .then((list) => !cancelled && setFlights(list))
      .catch((e: Error) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, demo]);

  // Bộ lọc + sắp xếp
  const [airlines, setAirlines] = useState<Set<string>>(new Set());
  const [buckets, setBuckets] = useState<Set<string>>(new Set());
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sort, setSort] = useState<SortKey>("price");

  const airlineOptions = useMemo(
    () => [...new Set([...DEFAULT_AIRLINES, ...flights.map((f) => f.airline)])],
    [flights],
  );
  const airlineCount = (name: string) =>
    flights.filter((f) => f.airline === name).length;

  const bounds = useMemo(() => {
    const prices = flights.map((f) => f.price);
    return prices.length
      ? { min: Math.min(...prices), max: Math.max(...prices) }
      : { min: 0, max: 0 };
  }, [flights]);
  const priceCap = maxPrice ?? bounds.max;

  const visible = useMemo(() => {
    const list = flights.filter((f) => {
      if (airlines.size && !airlines.has(f.airline)) return false;
      if (buckets.size) {
        const h = new Date(f.departure).getHours();
        if (!BUCKETS.some((b) => buckets.has(b.id) && h >= b.from && h < b.to))
          return false;
      }
      return f.price <= priceCap;
    });
    return list.sort((a, b) => {
      if (sort === "price") return a.price - b.price;
      if (sort === "duration")
        return (
          minutesBetween(a.departure, a.arrival) -
          minutesBetween(b.departure, b.arrival)
        );
      return new Date(a.departure).getTime() - new Date(b.departure).getTime();
    });
  }, [flights, airlines, buckets, priceCap, sort]);

  const cheapestId = useMemo(
    () =>
      visible.length
        ? visible.reduce((a, b) => (b.price < a.price ? b : a)).id
        : null,
    [visible],
  );

  const filtersActive =
    airlines.size > 0 || buckets.size > 0 || maxPrice !== null;
  const resetFilters = () => {
    setAirlines(new Set());
    setBuckets(new Set());
    setMaxPrice(null);
  };
  const toggle = (
    set: Set<string>,
    value: string,
    setter: (s: Set<string>) => void,
  ) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    setter(next);
  };

  const runSearch = (patch: Partial<typeof form> = {}) => {
    const f = { ...form, ...patch };
    if (f.from === f.to) return;
    const next: Record<string, string> = {
      from: f.from,
      to: f.to,
      date: f.date,
      pax: String(f.pax),
      class: f.cabin,
    };
    if (demo) next.demo = "1";
    setParams(next);
    resetFilters();
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runSearch();
  };

  const selectFlight = (f: Flight) =>
    navigate(
      `/booking/${encodeURIComponent(f.id)}?pax=${pax}&class=${cabin}&date=${date}${demo ? "&demo=1" : ""}`,
    );

  // Dải ngày: 7 ngày liên tiếp, bắt đầu từ (ngày đang xem − 3) nhưng không sớm hơn hôm nay
  const stripStart = shiftDate(date, -3) < today ? today : shiftDate(date, -3);
  const dateStrip = Array.from({ length: 7 }, (_, i) =>
    shiftDate(stripStart, i),
  );

  const sameRoute = form.from === form.to;

  return (
    <div className="ice-home">
      <SiteHeader />

      {/* Tiêu đề tuyến bay */}
      <section className="fs-hero">
        <h1>
          {cityOf(from)} → {cityOf(to)}
        </h1>
        <p>
          {longDate(date)} · {pax} hành khách ·{" "}
          {cabin === "economy" ? "Phổ thông" : "Thương gia"}
        </p>
      </section>

      {/* Thanh tìm kiếm (cùng kiểu với trang chủ) */}
      <div className="container fs-searchwrap">
        <form
          className="search"
          onSubmit={onSubmit}
          aria-label="Tìm chuyến bay"
        >
          <div className="search__tabs" role="radiogroup" aria-label="Hạng vé">
            {(["economy", "business"] as const).map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={form.cabin === c}
                className={form.cabin === c ? "tab tab--active" : "tab"}
                onClick={() => setForm({ ...form, cabin: c })}
              >
                {c === "economy" ? "Phổ thông" : "Thương gia"}
              </button>
            ))}
          </div>

          <div className="fs-grid">
            <label className="field">
              Từ
              <select
                value={form.from}
                onChange={(e) => setForm({ ...form, from: e.target.value })}
              >
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="fs-swap"
              aria-label="Đổi chiều bay"
              onClick={() => setForm({ ...form, from: form.to, to: form.from })}
            >
              <ArrowLeftRight size={18} />
            </button>

            <label className="field">
              Đến
              <select
                value={form.to}
                onChange={(e) => setForm({ ...form, to: e.target.value })}
              >
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              Ngày đi
              <span className="fs-date">
                <span>{viDate(form.date)}</span>
                <CalendarDays size={18} aria-hidden="true" />
                <input
                  type="date"
                  min={today}
                  value={form.date}
                  required
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value || today })
                  }
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker();
                    } catch {
                      /* trình duyệt không hỗ trợ showPicker: dùng ô mặc định */
                    }
                  }}
                />
              </span>
            </label>

            <label className="field">
              Hành khách
              <select
                value={form.pax}
                onChange={(e) =>
                  setForm({ ...form, pax: Number(e.target.value) })
                }
              >
                {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} khách
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="btn btn--primary btn--lg"
              disabled={sameRoute}
            >
              <Search size={18} /> Tìm chuyến bay
            </button>
          </div>
          {sameRoute && (
            <p className="fs-warn">Điểm đi và điểm đến phải khác nhau.</p>
          )}
        </form>
      </div>

      <div className="container fs-layout">
        {/* ------------------------ Bộ lọc ------------------------ */}
        <aside className="fs-side" aria-label="Bộ lọc">
          <div className="fs-panel">
            <div className="fs-panel__head">
              <h2>Bộ lọc</h2>
              <button
                type="button"
                className="fs-clear"
                onClick={resetFilters}
                disabled={!filtersActive}
              >
                Xoá tất cả
              </button>
            </div>

            <fieldset className="fs-group">
              <legend>Hãng hàng không</legend>
              {airlineOptions.map((a) => {
                const n = airlineCount(a);
                return (
                  <label
                    key={a}
                    className={
                      n === 0 && !loading ? "fs-check is-empty" : "fs-check"
                    }
                  >
                    <input
                      type="checkbox"
                      checked={airlines.has(a)}
                      onChange={() => toggle(airlines, a, setAirlines)}
                    />
                    <span>{a}</span>
                    {!loading && <em>{n}</em>}
                  </label>
                );
              })}
            </fieldset>

            <fieldset className="fs-group">
              <legend>Giờ cất cánh</legend>
              {BUCKETS.map((b) => (
                <label key={b.id} className="fs-check">
                  <input
                    type="checkbox"
                    checked={buckets.has(b.id)}
                    onChange={() => toggle(buckets, b.id, setBuckets)}
                  />
                  <span>
                    {b.label}
                    <small>{b.range}</small>
                  </span>
                </label>
              ))}
            </fieldset>

            {bounds.max > bounds.min && (
              <fieldset className="fs-group">
                <legend>Giá tối đa</legend>
                <input
                  className="fs-range"
                  type="range"
                  min={bounds.min}
                  max={bounds.max}
                  step={50000}
                  value={priceCap}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Giá tối đa"
                />
                <div className="fs-range__label">
                  <span>{vnd(bounds.min)}</span>
                  <strong>{vnd(priceCap)}</strong>
                </div>
              </fieldset>
            )}
          </div>

          <div className="fs-panel fs-help">
            <h3>Bạn cần hỗ trợ?</h3>
            <p>
              Đội ngũ nhân viên sẵn sàng giúp bạn tìm kiếm và đặt giữ chỗ 24/7.
            </p>
            <a href="tel:19001234">Tổng đài: 1900 1234</a>
          </div>
        </aside>

        {/* ----------------------- Kết quả ----------------------- */}
        <section className="fs-results" aria-live="polite">
          {dateAdjusted && (
            <p className="fs-note">
              Ngày {viDate(rawDate)} đã qua nên hệ thống chuyển sang hôm nay (
              {viDate(today)}).
            </p>
          )}

          <div className="fs-dates" role="tablist" aria-label="Chọn ngày bay">
            {dateStrip.map((d) => {
              const dt = new Date(`${d}T00:00:00`);
              return (
                <button
                  key={d}
                  role="tab"
                  aria-selected={d === date}
                  className={d === date ? "is-active" : ""}
                  onClick={() => runSearch({ date: d })}
                >
                  <span>
                    {dt.toLocaleDateString("vi-VN", { weekday: "short" })}
                  </span>
                  <strong>
                    {dt.getDate()}/{dt.getMonth() + 1}
                  </strong>
                </button>
              );
            })}
          </div>

          {!loading && !error && flights.length > 0 && (
            <div className="fs-toolbar">
              <p>
                <strong>{visible.length}</strong> chuyến bay phù hợp
              </p>
              <div className="fs-sort" role="radiogroup" aria-label="Sắp xếp">
                {SORTS.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={sort === key}
                    className={sort === key ? "is-active" : ""}
                    onClick={() => setSort(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <ul
              className="fs-list"
              aria-busy="true"
              aria-label="Đang tải chuyến bay"
            >
              {[0, 1, 2].map((i) => (
                <li key={i} className="fs-flight fs-skeleton" />
              ))}
            </ul>
          )}

          {!loading && error && (
            <div className="fs-empty" role="alert">
              <Plane size={32} />
              <h3>Chưa tải được danh sách chuyến bay</h3>
              <p>
                {error}. Hãy kiểm tra máy chủ backend đang chạy rồi thử lại.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => runSearch()}
              >
                Tải lại
              </button>
            </div>
          )}

          {!loading && !error && flights.length === 0 && (
            <div className="fs-empty">
              <Plane size={32} />
              <h3>Chưa có chuyến bay trong ngày này</h3>
              <p>
                Không tìm thấy chuyến {cityOf(from)} → {cityOf(to)} ngày{" "}
                {viDate(date)}. Thử ngày khác hoặc đổi chiều bay.
              </p>
              <div className="fs-empty__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => runSearch({ date: shiftDate(date, 1) })}
                >
                  Xem ngày {viDate(shiftDate(date, 1))}
                </button>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => runSearch({ from: to, to: from })}
                >
                  Đổi chiều bay
                </button>
              </div>
            </div>
          )}

          {!loading && !error && flights.length > 0 && visible.length === 0 && (
            <div className="fs-empty">
              <Plane size={32} />
              <h3>Không có chuyến nào khớp bộ lọc</h3>
              <p>Nới lỏng bộ lọc để xem thêm {flights.length} chuyến bay.</p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={resetFilters}
              >
                Xoá bộ lọc
              </button>
            </div>
          )}

          {!loading && !error && visible.length > 0 && (
            <ul className="fs-list">
              {visible.map((f) => (
                <li key={f.id} className="fs-flight">
                  <div className="fs-airline">
                    <span className="fs-mark" aria-hidden="true">
                      {f.flightNumber.slice(0, 2) || "✈"}
                    </span>
                    <div>
                      <strong>{f.airline}</strong>
                      <span>{f.flightNumber}</span>
                    </div>
                  </div>

                  <div className="fs-times">
                    <div>
                      <time>{hm(f.departure)}</time>
                      <span>{f.from}</span>
                    </div>
                    <div className="fs-path">
                      <small>{duration(f.departure, f.arrival)}</small>
                      <i>
                        <Plane size={16} />
                      </i>
                      <small>Bay thẳng</small>
                    </div>
                    <div>
                      <time>{hm(f.arrival)}</time>
                      <span>{f.to}</span>
                    </div>
                  </div>

                  <div className="fs-buy">
                    {f.id === cheapestId && (
                      <em className="fs-badge">Giá tốt nhất</em>
                    )}
                    <strong className="fs-price">{vnd(f.price)}</strong>
                    <small>/ khách</small>
                    {f.seatsLeft !== undefined && f.seatsLeft <= 5 && (
                      <small className="fs-low">
                        Chỉ còn {f.seatsLeft} chỗ
                      </small>
                    )}
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => selectFlight(f)}
                    >
                      Chọn chuyến
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <SiteFooter />
    </div>
  );
}
