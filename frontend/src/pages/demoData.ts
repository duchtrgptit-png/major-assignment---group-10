import type { Booking, Flight, Ticket } from "../types";

/**
 * Dữ liệu mẫu CHỈ để xem giao diện khi chưa có dữ liệu thật.
 * Chỉ được dùng khi chạy `npm run dev` và URL có ?demo=1.
 */
const at = (dayOffset: number, h: number, m: number) => {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
};

export const demoFlight = (id = "demo-0"): Flight =>
  ({
    _id: id,
    flightNumber: "VN213",
    airlineId: { _id: "a1", name: "Vietnam Airlines" },
    departureAirportId: {
      _id: "p1",
      code: "HAN",
      city: "Hà Nội",
      name: "Sân bay Nội Bài",
    },
    arrivalAirportId: {
      _id: "p2",
      code: "SGN",
      city: "Hồ Chí Minh",
      name: "Sân bay Tân Sơn Nhất",
    },
    departureTime: at(1, 8, 30),
    arrivalTime: at(1, 10, 40),
    economyPrice: 1890000,
    businessPrice: 4350000,
  }) as unknown as Flight;

export const demoBooking = (): Booking =>
  ({
    _id: "demo",
    bookingCode: "ITJ-8K2M9Q",
    status: "confirmed",
    flightId: { _id: "demo-0" },
  }) as unknown as Booking;

export const demoTickets = (): Ticket[] =>
  [
    {
      _id: "t1",
      passengerName: "NGUYEN VAN AN",
      seatNumber: "14C",
      ticketClass: "economy",
      ticketNumber: "738-2026120300142",
      status: "issued",
    },
    {
      _id: "t2",
      passengerName: "TRAN THI BINH",
      seatNumber: "3A",
      ticketClass: "business",
      ticketNumber: "738-2026120300143",
      status: "issued",
    },
  ] as unknown as Ticket[];
