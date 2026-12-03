
import "./theme.css";
import "./home.css";
import "./booking.css";

import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { Check, Plane, Trash2, UserPlus } from "lucide-react";

import { api, getToken, vnd, hm, day, duration } from "../api";
import type {
  Booking,
  Flight,
  PassengerInput,
  TicketClass,
} from "../types";

import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter";
import { demoFlight } from "./demoData";

const METHODS: [string, string, string][] = [
  ["momo", "MoMo", "Ví điện tử"],
  ["vnpay", "VNPay", "QR ngân hàng"],
  ["zalopay", "ZaloPay", "Ví điện tử"],
  ["credit_card", "Thẻ tín dụng", "Visa, Mastercard, JCB"],
];

const STEPS = ["Hành khách", "Thanh toán", "Nhận vé"];
const MAX_PAX = 9;

interface BookingDraft {
  pax: PassengerInput[];
  method: string;
  step: number;
}

interface BookingLocationState {
  bookingDraft?: BookingDraft;
}

const blank = (
  ticketClass: TicketClass = "economy",
): PassengerInput => ({
  fullName: "",
  dateOfBirth: "",
  passportNumber: "",
  ticketClass,
});

export default function BookingPage() {
  const { flightId } = useParams();
  const nav = useNavigate();
  const location = useLocation();
  const [sp] = useSearchParams();

  // Số hành khách và hạng vé mặc định lấy từ trang tìm kiếm
  const defaultClass: TicketClass =
    sp.get("class") === "business" ? "business" : "economy";

  const today = new Date().toISOString().slice(0, 10);

  // Chỉ dùng chế độ demo khi chạy môi trường development
  const demo = import.meta.env.DEV && sp.get("demo") === "1";

  const [flight, setFlight] = useState<Flight>();
  const [loadError, setLoadError] = useState("");

  const [pax, setPax] = useState<PassengerInput[]>(() =>
    Array.from(
      {
        length: Math.min(
          MAX_PAX,
          Math.max(1, Number(sp.get("pax")) || 1),
        ),
      },
      () => blank(defaultClass),
    ),
  );

  const [step, setStep] = useState(1);
  const [method, setMethod] = useState("momo");
  const [bookingId, setBookingId] = useState<string>();
  const [fail, setFail] = useState(false);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  // Hiển thị thông báo
  const say = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 3500);
  };

  // Khôi phục dữ liệu đặt vé sau khi đăng nhập
  useEffect(() => {
    const state = location.state as BookingLocationState | null;
    const draft = state?.bookingDraft;

    if (!draft) return;

    if (Array.isArray(draft.pax) && draft.pax.length > 0) {
      setPax(draft.pax.slice(0, MAX_PAX));
    }

    if (METHODS.some(([value]) => value === draft.method)) {
      setMethod(draft.method);
    }

    if (draft.step === 2) {
      setStep(2);
    } else {
      setStep(1);
    }

    // Xóa state sau khi khôi phục để tránh dùng lại dữ liệu cũ
    nav(`${location.pathname}${location.search}`, {
      replace: true,
      state: null,
    });
  }, [location.key, location.pathname, location.search, location.state, nav]);

  // Lấy thông tin chuyến bay
  useEffect(() => {
    if (demo) {
      setFlight(demoFlight(flightId));
      return;
    }

    setFlight(undefined);
    setLoadError("");

    api<Flight>(`/flights/${flightId}`)
      .then(setFlight)
      .catch((error: Error) => setLoadError(error.message));
  }, [flightId, demo]);

  // Cập nhật thông tin một hành khách
  const edit = (
    index: number,
    patch: Partial<PassengerInput>,
  ) => {
    setPax((previous) =>
      previous.map((passenger, i) =>
        i === index ? { ...passenger, ...patch } : passenger,
      ),
    );
  };

  // Đếm số hành khách theo hạng vé
  const n = (ticketClass: TicketClass) =>
    pax.filter((passenger) => passenger.ticketClass === ticketClass).length;

  // Tính tổng tiền
  const total = flight
    ? n("economy") * flight.economyPrice +
      n("business") * flight.businessPrice
    : 0;

  // Chuyển sang bước thanh toán
  const next = () => {
    if (
      pax.some(
        (passenger) =>
          !passenger.fullName.trim() ||
          !passenger.dateOfBirth ||
          !passenger.passportNumber.trim(),
      )
    ) {
      return say(
        "Nhập đủ họ tên, ngày sinh và số hộ chiếu cho từng hành khách",
      );
    }

    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Xử lý thanh toán
  const pay = async () => {
    // Chế độ demo không cần đăng nhập
    if (demo) {
      if (fail) {
        return say(
          "Thanh toán thất bại (demo). Bỏ chọn giả lập lỗi rồi thử lại.",
        );
      }

      setBusy(true);

      setTimeout(() => {
        nav("/ticket/demo?demo=1");
      }, 700);

      return;
    }

    // Khách chưa đăng nhập phải đăng nhập trước khi đặt vé
    if (!getToken()) {
      const bookingDraft: BookingDraft = {
        pax,
        method,
        step,
      };

      nav("/login", {
        state: {
          from: `${location.pathname}${location.search}`,
          bookingDraft,
        },
      });

      return;
    }

    setBusy(true);

    try {
      let id = bookingId;

      // Tạo Booking nếu chưa có
      if (!id) {
        const booking = await api<Booking>("/bookings", {
          method: "POST",
          body: JSON.stringify({
            flightId,
            passengers: pax,
          }),
        });

        id = booking._id;

        // Lưu ID để nếu thanh toán thất bại
        // thì thử lại không tạo Booking mới
        setBookingId(id);
      }

      // Gửi yêu cầu thanh toán
      await api("/payments", {
        method: "POST",
        body: JSON.stringify({
          bookingId: id,
          method,
          simulateFail: fail,
        }),
      });

      // Thanh toán thành công thì chuyển đến trang nhận vé
      nav(`/ticket/${id}`);
    } catch (error) {
      say((error as Error).message);
      setBusy(false);
    }
  };

  const f = flight;

  return (
    <div className="ice-home">
      <SiteHeader />

      <section className="bk-hero">
        <h1>Đặt vé</h1>

        <ol className="bk-steps" aria-label="Các bước đặt vé">
          {STEPS.map((stepName, index) => (
            <li
              key={stepName}
              className={
                index + 1 < step
                  ? "done"
                  : index + 1 === step
                    ? "on"
                    : ""
              }
              aria-current={
                index + 1 === step ? "step" : undefined
              }
            >
              <i>
                {index + 1 < step ? (
                  <Check size={15} />
                ) : (
                  index + 1
                )}
              </i>

              <span>{stepName}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="container bk-grid">
        <div className="bk-main">
          {loadError ? (
            <div className="bk-card bk-empty" role="alert">
              <Plane size={32} />

              <h2>Không tải được chuyến bay</h2>

              <p>{loadError}</p>

              <Link className="btn btn--primary" to="/">
                Tìm chuyến bay khác
              </Link>
            </div>
          ) : !f ? (
            <div className="bk-card bk-empty">
              Đang tải chuyến bay…
            </div>
          ) : step === 1 ? (
            <>
              {pax.map((passenger, index) => (
                <section className="bk-card" key={index}>
                  <div className="bk-ph">
                    <h2>
                      <span className="bk-num">
                        {index + 1}
                      </span>{" "}
                      Hành khách {index + 1}
                    </h2>

                    {pax.length > 1 && (
                      <button
                        type="button"
                        className="bk-remove"
                        onClick={() =>
                          setPax((previous) =>
                            previous.filter(
                              (_, i) => i !== index,
                            ),
                          )
                        }
                      >
                        <Trash2 size={16} /> Xoá
                      </button>
                    )}
                  </div>

                  <div className="bk-f2">
                    <label className="bk-field bk-wide">
                      Họ và tên

                      <input
                        value={passenger.fullName}
                        autoComplete="name"
                        placeholder="Nhập đúng như trên hộ chiếu"
                        onChange={(event) =>
                          edit(index, {
                            fullName: event.target.value,
                          })
                        }
                      />
                    </label>

                    <label className="bk-field">
                      Ngày sinh

                      <input
                        type="date"
                        max={today}
                        value={passenger.dateOfBirth}
                        onChange={(event) =>
                          edit(index, {
                            dateOfBirth: event.target.value,
                          })
                        }
                      />
                    </label>

                    <label className="bk-field">
                      Số hộ chiếu

                      <input
                        value={passenger.passportNumber}
                        placeholder="VD: C1234567"
                        onChange={(event) =>
                          edit(index, {
                            passportNumber:
                              event.target.value.toUpperCase(),
                          })
                        }
                      />
                    </label>

                    <label className="bk-field bk-wide">
                      Hạng vé

                      <select
                        value={passenger.ticketClass}
                        onChange={(event) =>
                          edit(index, {
                            ticketClass:
                              event.target.value as TicketClass,
                          })
                        }
                      >
                        <option value="economy">
                          Phổ thông · {vnd(f.economyPrice)}
                        </option>

                        <option value="business">
                          Thương gia · {vnd(f.businessPrice)}
                        </option>
                      </select>
                    </label>
                  </div>
                </section>
              ))}

              <div className="bk-act">
                <button
                  type="button"
                  className="btn btn--outline"
                  disabled={pax.length >= MAX_PAX}
                  onClick={() =>
                    setPax((previous) => [
                      ...previous,
                      blank(
                        previous[previous.length - 1]
                          ?.ticketClass ?? defaultClass,
                      ),
                    ])
                  }
                >
                  <UserPlus size={18} /> Thêm hành khách
                </button>

                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={next}
                >
                  Tiếp tục
                </button>
              </div>
            </>
          ) : (
            <section className="bk-card">
              <h2 className="bk-title">
                Phương thức thanh toán
              </h2>

              <div
                className="bk-pm"
                role="radiogroup"
                aria-label="Phương thức thanh toán"
              >
                {METHODS.map(([value, label, description]) => (
                  <label
                    key={value}
                    className={
                      method === value ? "is-on" : ""
                    }
                  >
                    <input
                      type="radio"
                      name="method"
                      checked={method === value}
                      onChange={() => setMethod(value)}
                    />

                    <span
                      className="bk-dot"
                      aria-hidden="true"
                    />

                    <span>
                      <b>{label}</b>
                      <small>{description}</small>
                    </span>
                  </label>
                ))}
              </div>

              <label className="bk-demo">
                <input
                  type="checkbox"
                  checked={fail}
                  onChange={(event) =>
                    setFail(event.target.checked)
                  }
                />

                Giả lập thanh toán thất bại (chế độ demo)
              </label>

              <div className="bk-act">
                <button
                  type="button"
                  className="btn btn--outline"
                  disabled={busy}
                  onClick={() => setStep(1)}
                >
                  Quay lại
                </button>

                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={busy}
                  onClick={pay}
                >
                  {busy
                    ? "Đang xử lý…"
                    : `Thanh toán ${vnd(total)}`}
                </button>
              </div>
            </section>
          )}
        </div>

        {f && (
          <aside
            className="bk-card bk-sum"
            aria-label="Tóm tắt chuyến bay"
          >
            <div className="bk-sum__head">
              <small>
                {f.airlineId?.name} · {f.flightNumber}
              </small>

              <div className="bk-rt">
                <div>
                  <b>{f.departureAirportId?.code}</b>
                  <span>{f.departureAirportId?.city}</span>
                </div>

                <i>
                  <Plane size={18} />
                </i>

                <div>
                  <b>{f.arrivalAirportId?.code}</b>
                  <span>{f.arrivalAirportId?.city}</span>
                </div>
              </div>
            </div>

            <div className="bk-sum__body">
              <div className="bk-row">
                <span>Khởi hành</span>

                <b>
                  {hm(f.departureTime)} · {day(f.departureTime)}
                </b>
              </div>

              <div className="bk-row">
                <span>Đến nơi</span>

                <b>
                  {hm(f.arrivalTime)} · {day(f.arrivalTime)}
                </b>
              </div>

              <div className="bk-row">
                <span>Thời gian bay</span>

                <b>
                  {duration(
                    f.departureTime,
                    f.arrivalTime,
                  )}
                </b>
              </div>

              <hr />

              {n("economy") > 0 && (
                <div className="bk-row">
                  <span>
                    Phổ thông × {n("economy")}
                  </span>

                  <b>
                    {vnd(n("economy") * f.economyPrice)}
                  </b>
                </div>
              )}

              {n("business") > 0 && (
                <div className="bk-row">
                  <span>
                    Thương gia × {n("business")}
                  </span>

                  <b>
                    {vnd(n("business") * f.businessPrice)}
                  </b>
                </div>
              )}

              <div className="bk-total">
                <span>Tổng cộng</span>

                <strong>{vnd(total)}</strong>
              </div>
            </div>
          </aside>
        )}
      </div>

      <div
        className={toast ? "bk-toast is-show" : "bk-toast"}
        role="status"
      >
        {toast}
      </div>

      <SiteFooter />
    </div>
  );
}
