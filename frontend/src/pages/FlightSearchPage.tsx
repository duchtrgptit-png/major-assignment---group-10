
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

interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
  seatsLeft?: number;
}

/**
 * Chuyển dữ liệu chuyến bay từ MongoDB/API
 * sang cấu trúc Flight sử dụng trong giao diện.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeFlight(raw: any, cabin: Cabin): Flight {
  const price =
    cabin === "business"
      ? raw.businessPrice
      : raw.economyPrice;

  return {
    id: String(raw._id ?? raw.id),
    flightNumber: raw.flightNumber ?? "",
    airline:
      raw.airlineId?.name ??
      raw.airline?.name ??
      "Hãng bay",
    from:
      raw.departureAirportId?.code ??
      raw.from ??
      "",
    to:
      raw.arrivalAirportId?.code ??
      raw.to ??
      "",
    departure: raw.departureTime,
    arrival: raw.arrivalTime,
    price: Number(price ?? raw.price ?? 0),
    seatsLeft: raw.availableSeats ?? raw.seatsLeft,
  };
}

/**
 * Lấy danh sách chuyến bay từ backend.
 *
 * API hiện tại trong api.ts có thể đã bóc response.data.
 * Tuy nhiên hàm này vẫn hỗ trợ cả trường hợp API trả về
 * object có data, flights hoặc items.
 */
async function fetchFlights(
  query: string,
  cabin: Cabin,
): Promise<Flight[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response = await api<any>(`/flights/search?${query}`);

  const list = Array.isArray(response)
    ? response
    : response?.data ??
      response?.flights ??
      response?.items ??
      [];

  if (!Array.isArray(list)) {
    throw new Error("Dữ liệu chuyến bay không hợp lệ");
  }

  return list.map((flight: unknown) =>
    normalizeFlight(flight, cabin),
  );
}

/**
 * Dữ liệu mẫu để xem giao diện khi backend chưa sẵn sàng.
 * Chỉ sử dụng khi thêm ?demo=1 vào URL trong môi trường dev.
 */
function makeDemo(
  from: string,
  to: string,
  date: string,
  cabin: Cabin,
): Flight[] {
  const rows: [
    string,
    string,
    number,
    number,
    number,
    number,
  ][] = [
    ["Vietnam Airlines", "VN", 6, 15, 125, 1890000],
    ["VietJet Air", "VJ", 7, 40, 130, 1250000],
    ["Bamboo Airways", "QH", 9, 5, 125, 1620000],
    ["Vietnam Airlines", "VN", 12, 30, 125, 2050000],
    ["VietJet Air", "VJ", 15, 20, 135, 1190000],
    ["Vietravel Airlines", "VU", 18, 45, 130, 1480000],
    ["Bamboo Airways", "QH", 21, 10, 125, 1390000],
  ];

  return rows.map(
    ([airline, code, h, m, dur, price], i) => {
      const dep = new Date(`${date}T00:00:00`);

      dep.setHours(h, m);

      const arr = new Date(
        dep.getTime() + dur * 60000,
      );

      return {
        id: `demo-${i}`,
        flightNumber: `${code}${200 + i * 37}`,
        airline,
        from,
        to,
        departure: dep.toISOString(),
        arrival: arr.toISOString(),
        price:
          cabin === "business"
            ? Math.round((price * 2.4) / 1000) * 1000
            : price,
        seatsLeft: i % 3 === 0 ? 4 : undefined,
      };
    },
  );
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
  AIRPORTS.find((airport) => airport.code === code)?.city ??
  code;

/**
 * Trang chủ gửi "Hà Nội (HAN)" lên URL.
 * Hàm này lấy mã sân bay HAN.
 */
function codeOf(value: string | null, fallback: string) {
  if (!value) return fallback;

  const match = value.match(/\(([A-Za-z]{3})\)/);

  const code = (
    match ? match[1] : value
  )
    .trim()
    .toUpperCase();

  return AIRPORTS.some(
    (airport) => airport.code === code,
  )
    ? code
    : fallback;
}

const BUCKETS = [
  {
    id: "dawn",
    label: "Sáng sớm",
    range: "00:00 – 06:00",
    from: 0,
    to: 6,
  },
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

/* ============================= Tiện ích ============================= */

const pad = (n: number) =>
  String(n).padStart(2, "0");

const toInputDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}`;

const viDate = (iso: string) =>
  iso.split("-").reverse().join("/");

const shiftDate = (iso: string, days: number) => {
  const date = new Date(`${iso}T00:00:00`);

  date.setDate(date.getDate() + days);

  return toInputDate(date);
};

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(
    "vi-VN",
    {
      weekday: "long",
      day: "numeric",
      month: "numeric",
      year: "numeric",
    },
  );

/* ============================== Trang ============================== */

export default function FlightSearchPage() {
  const navigate = useNavigate();

  const [params, setParams] = useSearchParams();

  const today = toInputDate(new Date());

  // Giá trị tìm kiếm lấy từ URL
  const from = codeOf(params.get("from"), "HAN");

  const to = codeOf(params.get("to"), "SGN");

  const rawDate = params.get("date") || today;

  const date = rawDate < today ? today : rawDate;

  const dateAdjusted = rawDate < today;

  const cabin: Cabin =
    params.get("class") === "business"
      ? "business"
      : "economy";

  const pax = Math.min(
    9,
    Math.max(1, Number(params.get("pax")) || 1),
  );

  const demo =
    import.meta.env.DEV &&
    params.get("demo") === "1";

  // Form chỉnh sửa tìm kiếm
  const [form, setForm] = useState({
    from,
    to,
    date,
    pax,
    cabin,
  });

  useEffect(() => {
    setForm({
      from,
      to,
      date,
      pax,
      cabin,
    });
  }, [from, to, date, pax, cabin]);

  // Dữ liệu chuyến bay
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

  // Gọi API lấy chuyến bay
  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError("");

    const job = demo
      ? Promise.resolve(
          makeDemo(from, to, date, cabin),
        )
      : fetchFlights(query, cabin);

    job
      .then((list) => {
        if (!cancelled) {
          setFlights(list);
        }
      })
      .catch((e: Error) => {
        if (!cancelled) {
          setFlights([]);
          setError(e.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, demo]);

  // Bộ lọc
  const [airlines, setAirlines] = useState<Set<string>>(
    new Set(),
  );

  const [buckets, setBuckets] = useState<Set<string>>(
    new Set(),
  );

  const [maxPrice, setMaxPrice] = useState<number | null>(
    null,
  );

  /**
   * Chỉ hiển thị các hãng hàng không thực sự có
   * trong kết quả tìm kiếm từ backend.
   */
  const airlineOptions = useMemo(
    () => [
      ...new Set(
        flights
          .map((flight) => flight.airline)
          .filter(Boolean),
      ),
    ],
    [flights],
  );

  const airlineCount = (name: string) =>
    flights.filter(
      (flight) => flight.airline === name,
    ).length;

  const bounds = useMemo(() => {
    const prices = flights.map(
      (flight) => flight.price,
    );

    return prices.length
      ? {
          min: Math.min(...prices),
          max: Math.max(...prices),
        }
      : {
          min: 0,
          max: 0,
        };
  }, [flights]);

  const priceCap = maxPrice ?? bounds.max;

  // Lọc chuyến bay, không tự động sắp xếp
  const visible = useMemo(() => {
    return flights.filter((flight) => {
      if (
        airlines.size &&
        !airlines.has(flight.airline)
      ) {
        return false;
      }

      if (buckets.size) {
        const hour = new Date(
          flight.departure,
        ).getHours();

        if (
          !BUCKETS.some(
            (bucket) =>
              buckets.has(bucket.id) &&
              hour >= bucket.from &&
              hour < bucket.to,
          )
        ) {
          return false;
        }
      }

      return flight.price <= priceCap;
    });
  }, [
    flights,
    airlines,
    buckets,
    priceCap,
  ]);

  const filtersActive =
    airlines.size > 0 ||
    buckets.size > 0 ||
    maxPrice !== null;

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

    if (next.has(value)) {
      next.delete(value);
    } else {
      next.add(value);
    }

    setter(next);
  };

  // Thực hiện tìm kiếm
  const runSearch = (
    patch: Partial<typeof form> = {},
  ) => {
    const f = {
      ...form,
      ...patch,
    };

    if (f.from === f.to) return;

    const next: Record<string, string> = {
      from: f.from,
      to: f.to,
      date: f.date,
      pax: String(f.pax),
      class: f.cabin,
    };

    if (demo) {
      next.demo = "1";
    }

    setParams(next);

    resetFilters();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    runSearch();
  };

  // Chọn chuyến bay và chuyển sang trang Booking
  const selectFlight = (flight: Flight) => {
    navigate(
      `/booking/${encodeURIComponent(
        flight.id,
      )}?pax=${pax}&class=${cabin}&date=${date}${
        demo ? "&demo=1" : ""
      }`,
    );
  };

  // Dải ngày: 7 ngày liên tiếp
  const stripStart =
    shiftDate(date, -3) < today
      ? today
      : shiftDate(date, -3);

  const dateStrip = Array.from(
    { length: 7 },
    (_, i) => shiftDate(stripStart, i),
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
          {cabin === "economy"
            ? "Phổ thông"
            : "Thương gia"}
        </p>
      </section>

      {/* Thanh tìm kiếm */}
      <div className="container fs-searchwrap">
        <form
          className="search"
          onSubmit={onSubmit}
          aria-label="Tìm chuyến bay"
        >
          <div
            className="search__tabs"
            role="radiogroup"
            aria-label="Hạng vé"
          >
            {(
              ["economy", "business"] as const
            ).map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={form.cabin === c}
                className={
                  form.cabin === c
                    ? "tab tab--active"
                    : "tab"
                }
                onClick={() =>
                  setForm({
                    ...form,
                    cabin: c,
                  })
                }
              >
                {c === "economy"
                  ? "Phổ thông"
                  : "Thương gia"}
              </button>
            ))}
          </div>

          <div className="fs-grid">
            <label className="field">
              Từ

              <select
                value={form.from}
                onChange={(e) =>
                  setForm({
                    ...form,
                    from: e.target.value,
                  })
                }
              >
                {AIRPORTS.map((airport) => (
                  <option
                    key={airport.code}
                    value={airport.code}
                  >
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="fs-swap"
              aria-label="Đổi chiều bay"
              onClick={() =>
                setForm({
                  ...form,
                  from: form.to,
                  to: form.from,
                })
              }
            >
              <ArrowLeftRight size={18} />
            </button>

            <label className="field">
              Đến

              <select
                value={form.to}
                onChange={(e) =>
                  setForm({
                    ...form,
                    to: e.target.value,
                  })
                }
              >
                {AIRPORTS.map((airport) => (
                  <option
                    key={airport.code}
                    value={airport.code}
                  >
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              Ngày đi

              <span className="fs-date">
                <span>{viDate(form.date)}</span>

                <CalendarDays
                  size={18}
                  aria-hidden="true"
                />

                <input
                  type="date"
                  min={today}
                  value={form.date}
                  required
                  onChange={(e) =>
                    setForm({
                      ...form,
                      date: e.target.value || today,
                    })
                  }
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker();
                    } catch {
                      // Trình duyệt không hỗ trợ showPicker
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
                  setForm({
                    ...form,
                    pax: Number(e.target.value),
                  })
                }
              >
                {Array.from(
                  { length: 9 },
                  (_, i) => i + 1,
                ).map((n) => (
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
              <Search size={18} />
              Tìm chuyến bay
            </button>
          </div>

          {sameRoute && (
            <p className="fs-warn">
              Điểm đi và điểm đến phải khác nhau.
            </p>
          )}
        </form>
      </div>

      <div className="container fs-layout">
        {/* Bộ lọc */}
        <aside
          className="fs-side"
          aria-label="Bộ lọc"
        >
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

              {airlineOptions.map((airline) => {
                const count = airlineCount(airline);

                return (
                  <label
                    key={airline}
                    className={
                      count === 0 && !loading
                        ? "fs-check is-empty"
                        : "fs-check"
                    }
                  >
                    <input
                      type="checkbox"
                      checked={airlines.has(airline)}
                      onChange={() =>
                        toggle(
                          airlines,
                          airline,
                          setAirlines,
                        )
                      }
                    />

                    <span>{airline}</span>

                    {!loading && (
                      <em>{count}</em>
                    )}
                  </label>
                );
              })}

              {!loading &&
                !error &&
                airlineOptions.length === 0 && (
                  <small>
                    Chưa có hãng bay trong kết quả.
                  </small>
                )}
            </fieldset>

            <fieldset className="fs-group">
              <legend>Giờ cất cánh</legend>

              {BUCKETS.map((bucket) => (
                <label
                  key={bucket.id}
                  className="fs-check"
                >
                  <input
                    type="checkbox"
                    checked={buckets.has(bucket.id)}
                    onChange={() =>
                      toggle(
                        buckets,
                        bucket.id,
                        setBuckets,
                      )
                    }
                  />

                  <span>
                    {bucket.label}
                    <small>{bucket.range}</small>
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
                  onChange={(e) =>
                    setMaxPrice(Number(e.target.value))
                  }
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
              Đội ngũ nhân viên sẵn sàng giúp bạn tìm
              kiếm và đặt giữ chỗ 24/7.
            </p>

            <a href="tel:19001234">
              Tổng đài: 1900 1234
            </a>
          </div>
        </aside>

        {/* Kết quả tìm kiếm */}
        <section
          className="fs-results"
          aria-live="polite"
        >
          {dateAdjusted && (
            <p className="fs-note">
              Ngày {viDate(rawDate)} đã qua nên hệ thống
              chuyển sang hôm nay ({viDate(today)}).
            </p>
          )}

          {/* Dải ngày */}
          <div
            className="fs-dates"
            role="tablist"
            aria-label="Chọn ngày bay"
          >
            {dateStrip.map((d) => {
              const dt = new Date(`${d}T00:00:00`);

              return (
                <button
                  key={d}
                  role="tab"
                  aria-selected={d === date}
                  className={
                    d === date ? "is-active" : ""
                  }
                  onClick={() =>
                    runSearch({ date: d })
                  }
                >
                  <span>
                    {dt.toLocaleDateString("vi-VN", {
                      weekday: "short",
                    })}
                  </span>

                  <strong>
                    {dt.getDate()}/{dt.getMonth() + 1}
                  </strong>
                </button>
              );
            })}
          </div>

          {/* Số lượng chuyến bay */}
          {!loading &&
            !error &&
            flights.length > 0 && (
              <div className="fs-toolbar">
                <p>
                  <strong>{visible.length}</strong>{" "}
                  chuyến bay phù hợp
                </p>
              </div>
            )}

          {/* Loading */}
          {loading && (
            <ul
              className="fs-list"
              aria-busy="true"
              aria-label="Đang tải chuyến bay"
            >
              {[0, 1, 2].map((i) => (
                <li
                  key={i}
                  className="fs-flight fs-skeleton"
                />
              ))}
            </ul>
          )}

          {/* Lỗi API */}
          {!loading && error && (
            <div
              className="fs-empty"
              role="alert"
            >
              <Plane size={32} />

              <h3>
                Chưa tải được danh sách chuyến bay
              </h3>

              <p>
                {error}. Hãy kiểm tra máy chủ backend
                đang chạy rồi thử lại.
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

          {/* Không có chuyến bay */}
          {!loading &&
            !error &&
            flights.length === 0 && (
              <div className="fs-empty">
                <Plane size={32} />

                <h3>
                  Chưa có chuyến bay trong ngày này
                </h3>

                <p>
                  Không tìm thấy chuyến {cityOf(from)}{" "}
                  → {cityOf(to)} ngày {viDate(date)}.
                  Thử ngày khác hoặc đổi chiều bay.
                </p>

                <div className="fs-empty__actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() =>
                      runSearch({
                        date: shiftDate(date, 1),
                      })
                    }
                  >
                    Xem ngày {viDate(
                      shiftDate(date, 1),
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() =>
                      runSearch({
                        from: to,
                        to: from,
                      })
                    }
                  >
                    Đổi chiều bay
                  </button>
                </div>
              </div>
            )}

          {/* Không có chuyến phù hợp bộ lọc */}
          {!loading &&
            !error &&
            flights.length > 0 &&
            visible.length === 0 && (
              <div className="fs-empty">
                <Plane size={32} />

                <h3>
                  Không có chuyến nào khớp bộ lọc
                </h3>

                <p>
                  Nới lỏng bộ lọc để xem thêm{" "}
                  {flights.length} chuyến bay.
                </p>

                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={resetFilters}
                >
                  Xoá bộ lọc
                </button>
              </div>
            )}

          {/* Danh sách chuyến bay */}
          {!loading &&
            !error &&
            visible.length > 0 && (
              <ul className="fs-list">
                {visible.map((flight) => (
                  <li
                    key={flight.id}
                    className="fs-flight"
                  >
                    <div className="fs-airline">
                      <span
                        className="fs-mark"
                        aria-hidden="true"
                      >
                        {flight.flightNumber.slice(0, 2) ||
                          "✈"}
                      </span>

                      <div>
                        <strong>
                          {flight.airline}
                        </strong>

                        <span>
                          {flight.flightNumber}
                        </span>
                      </div>
                    </div>

                    <div className="fs-times">
                      <div>
                        <time>
                          {hm(flight.departure)}
                        </time>

                        <span>{flight.from}</span>
                      </div>

                      <div className="fs-path">
                        <small>
                          {duration(
                            flight.departure,
                            flight.arrival,
                          )}
                        </small>

                        <i>
                          <Plane size={16} />
                        </i>

                        <small>Bay thẳng</small>
                      </div>

                      <div>
                        <time>
                          {hm(flight.arrival)}
                        </time>

                        <span>{flight.to}</span>
                      </div>
                    </div>

                    <div className="fs-buy">
                      <strong className="fs-price">
                        {vnd(flight.price)}
                      </strong>

                      <small>/ khách</small>

                      {flight.seatsLeft !== undefined &&
                        flight.seatsLeft <= 5 && (
                          <small className="fs-low">
                            Chỉ còn {flight.seatsLeft} chỗ
                          </small>
                        )}

                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() =>
                          selectFlight(flight)
                        }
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
