import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plane, Ticket as TicketIcon } from "lucide-react";

import { api, hm, day } from "../api";
import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter";

interface MyTicket {
  _id: string;
  ticketNumber: string;
  passengerName: string;
  seatNumber?: string;
  ticketClass: "economy" | "business";
  status: "issued" | "cancelled";
  bookingId: {
    _id: string;
    bookingCode: string;
    status: string;
    totalAmount: number;
  };
  flightId: {
    _id: string;
    flightNumber: string;
    departureTime: string;
    arrivalTime: string;
    status: string;
  };
}


const CLASS_LABEL = {
  economy: "Phổ thông",
  business: "Thương gia",
};

export default function MyTickets() {
  const [tickets, setTickets] = useState<MyTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyTickets = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api<MyTicket[]>("/bookings/my-tickets");

console.log("Danh sách vé:", response);

setTickets(Array.isArray(response) ? response : []);
      } catch (e) {
        setError((e as Error).message || "Không thể tải danh sách vé.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyTickets();
  }, []);

  return (
    <div className="ice-home">
      <SiteHeader />

      <section className="bk-hero bk-hero--sm">
        <h1>Vé đã mua</h1>
        <p>Quản lý và xem lại những vé máy bay của bạn</p>
      </section>

      <main className="container tk-wrap">
        {loading ? (
          <div className="bk-card bk-empty">Đang tải danh sách vé...</div>
        ) : error ? (
          <div className="bk-card bk-empty" role="alert">
            <TicketIcon size={32} />
            <h2>Không tải được vé</h2>
            <p>{error}</p>
            <Link to="/" className="btn btn--primary">
              Về trang chủ
            </Link>
          </div>
        ) : tickets.length === 0 ? (
          <div className="bk-card bk-empty">
            <Plane size={32} />
            <h2>Bạn chưa có vé nào</h2>
            <p>Những vé được xuất sau khi thanh toán thành công sẽ hiển thị ở đây.</p>
            <Link to="/" className="btn btn--primary">
              Tìm chuyến bay
            </Link>
          </div>
        ) : (
          <>
            <div className="bk-card" style={{ marginBottom: 20, padding: 20 }}>
              <h2 style={{ margin: 0 }}>Danh sách vé của bạn</h2>
              <p style={{ marginBottom: 0 }}>
                Bạn hiện có {tickets.length} vé.
              </p>
            </div>

            {tickets.map((ticket) => (
              <article
                key={ticket._id}
                className="bk-card"
                style={{ marginBottom: 16, padding: 20 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <strong>{ticket.flightId?.flightNumber ?? "Chuyến bay"}</strong>
                    <p style={{ margin: "6px 0" }}>
                      Mã vé: {ticket.ticketNumber}
                    </p>
                  </div>

                  <span
                    className={
                      ticket.status === "cancelled"
                        ? "tk-badge is-bad"
                        : "tk-badge"
                    }
                  >
                    {ticket.status === "issued" ? "Đã xuất vé" : "Đã huỷ"}
                  </span>
                </div>

                <hr style={{ margin: "16px 0", opacity: 0.2 }} />

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                    gap: 16,
                  }}
                >
                  <div>
                    <small>Hành khách</small>
                    <p><strong>{ticket.passengerName}</strong></p>
                  </div>

                  <div>
                    <small>Số ghế</small>
                    <p><strong>{ticket.seatNumber ?? "Chưa xếp"}</strong></p>
                  </div>

                  <div>
                    <small>Hạng vé</small>
                    <p><strong>{CLASS_LABEL[ticket.ticketClass]}</strong></p>
                  </div>

                  <div>
                    <small>Ngày khởi hành</small>
                    <p>
                      <strong>
                        {ticket.flightId?.departureTime
                          ? `${hm(ticket.flightId.departureTime)} · ${day(ticket.flightId.departureTime)}`
                          : "Chưa có thông tin"}
                      </strong>
                    </p>
                  </div>

                  <div>
                    <small>Mã đặt chỗ</small>
                    <p>
                      <strong>
                        {ticket.bookingId?.bookingCode ?? "Không xác định"}
                      </strong>
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: 12 }}>
                  <Link
                    to={`/ticket/${ticket.bookingId._id}`}
                    className="btn btn--outline"
                  >
                    Xem chi tiết vé
                  </Link>
                </div>
              </article>
            ))}
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}