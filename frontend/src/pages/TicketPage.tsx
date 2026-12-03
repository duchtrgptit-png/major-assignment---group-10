import "./theme.css";
import "./home.css";
import "./booking.css";
import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { Plane, Printer } from "lucide-react";
import { api, hm, day, duration } from "../api";
import type { Booking, Flight, Ticket } from "../types";
import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter";
import { demoBooking, demoFlight, demoTickets } from "./demoData";

const CLASS_LABEL = { economy: "Phổ thông", business: "Thương gia" };

export default function TicketPage() {
  const { bookingId } = useParams();
  const [sp] = useSearchParams();
  const demo = import.meta.env.DEV && sp.get("demo") === "1"; // chỉ để xem giao diện
  const [booking, setBooking] = useState<Booking>();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [flight, setFlight] = useState<Flight>();
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      if (demo) {
        setBooking(demoBooking());
        setTickets(demoTickets());
        setFlight(demoFlight());
        return;
      }
      try {
        const d = await api<{ booking: Booking; tickets: Ticket[] }>(
          `/bookings/${bookingId}`,
        );
        setBooking(d.booking);
        setTickets(d.tickets);
        // route booking chỉ populate flight cơ bản, cần gọi thêm để có sân bay và hãng bay
        setFlight(await api<Flight>(`/flights/${d.booking.flightId._id}`));
      } catch (e) {
        setError((e as Error).message);
      }
    })();
  }, [bookingId, demo]);

  const f = flight;
  return (
    <div className="ice-home">
      <SiteHeader />

      <section className="bk-hero bk-hero--sm">
        <h1>Vé của bạn</h1>
        {booking && <p>Mã đặt chỗ: {booking.bookingCode}</p>}
      </section>

      <div className="container tk-wrap">
        {error ? (
          <div className="bk-card bk-empty" role="alert">
            <Plane size={32} />
            <h2>Không mở được vé</h2>
            <p>{error}</p>
            <Link className="btn btn--primary" to="/">
              Về trang chủ
            </Link>
          </div>
        ) : !booking || !f ? (
          <div className="bk-card bk-empty">Đang tải vé…</div>
        ) : tickets.length === 0 ? (
          <div className="bk-card bk-empty">
            <Plane size={32} />
            <h2>Chưa có vé được xuất</h2>
            <p>
              Đơn {booking.bookingCode} đang ở trạng thái {booking.status}. Vé
              sẽ hiện sau khi thanh toán thành công.
            </p>
            <Link className="btn btn--primary" to="/">
              Về trang chủ
            </Link>
          </div>
        ) : (
          <>
            {tickets.map((t) => (
              <article
                key={t._id}
                className={t.ticketClass === "business" ? "tk tk--biz" : "tk"}
              >
                <div className="tk-main">
                  <div className="tk-top">
                    <span>
                      {f.airlineId?.name} · {f.flightNumber}
                    </span>
                    <span
                      className={
                        t.status === "cancelled"
                          ? "tk-badge is-bad"
                          : "tk-badge"
                      }
                    >
                      {t.status === "issued" ? "Đã xuất vé" : "Đã huỷ"}
                    </span>
                  </div>

                  <div className="tk-route">
                    <div>
                      <b>{f.departureAirportId?.code}</b>
                      <span>{f.departureAirportId?.city}</span>
                      <small>
                        {hm(f.departureTime)} · {day(f.departureTime)}
                      </small>
                    </div>
                    <div className="tk-path">
                      <small>{duration(f.departureTime, f.arrivalTime)}</small>
                      <i>
                        <Plane size={18} />
                      </i>
                    </div>
                    <div className="tk-right">
                      <b>{f.arrivalAirportId?.code}</b>
                      <span>{f.arrivalAirportId?.city}</span>
                      <small>
                        {hm(f.arrivalTime)} · {day(f.arrivalTime)}
                      </small>
                    </div>
                  </div>

                  <dl className="tk-meta">
                    <div>
                      <dt>Hành khách</dt>
                      <dd>{t.passengerName}</dd>
                    </div>
                    <div>
                      <dt>Ghế</dt>
                      <dd>{t.seatNumber ?? "Chưa xếp"}</dd>
                    </div>
                    <div>
                      <dt>Hạng vé</dt>
                      <dd>{CLASS_LABEL[t.ticketClass]}</dd>
                    </div>
                    <div>
                      <dt>Mã đặt chỗ</dt>
                      <dd>{booking.bookingCode}</dd>
                    </div>
                  </dl>
                </div>

                <div className="tk-stub">
                  <div className="tk-qr">
                    <QRCodeSVG value={t.ticketNumber} size={104} />
                  </div>
                  <p>{t.ticketNumber}</p>
                </div>
              </article>
            ))}

            <div className="bk-act bk-noprint">
              <Link className="btn btn--outline" to="/">
                Về trang chủ
              </Link>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => window.print()}
              >
                <Printer size={18} /> In vé
              </button>
            </div>
          </>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
