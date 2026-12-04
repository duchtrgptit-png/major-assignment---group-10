
export type TicketClass = "economy" | "business";

export interface SeatMap {
  economy: string[];
  business: string[];
}

const SEATS_PER_ROW = ["A", "B", "C", "D"];

// Tạo danh sách mã ghế cho từng hạng
export const generateSeatMap = (
  economyCount: number,
  businessCount: number,
): SeatMap => {
  const seats: SeatMap = {
    economy: [],
    business: [],
  };

  // Business được xếp ở các hàng đầu tiên
  let row = 1;

  for (let i = 0; i < businessCount; i++) {
    const column = SEATS_PER_ROW[i % SEATS_PER_ROW.length]!;

    seats.business.push(`${row}${column}`);

    if ((i + 1) % SEATS_PER_ROW.length === 0) {
      row++;
    }
  }

  // Economy bắt đầu sau hàng Business
  if (businessCount % SEATS_PER_ROW.length !== 0) {
    row++;
  }

  for (let i = 0; i < economyCount; i++) {
    const column = SEATS_PER_ROW[i % SEATS_PER_ROW.length]!;

    seats.economy.push(`${row}${column}`);

    if ((i + 1) % SEATS_PER_ROW.length === 0) {
      row++;
    }
  }

  return seats;
};

// Trộn ngẫu nhiên danh sách ghế (Fisher-Yates)
const shuffleSeats = (seats: string[]): string[] => {
  const result = [...seats];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    const temp = result[i]!;
    result[i] = result[j]!;
    result[j] = temp;
  }

  return result;
};

// Phân bổ ghế ngẫu nhiên

export const assignRandomSeats = (
  ticketClass: TicketClass,
  quantity: number,
  seatMap: SeatMap,
  occupiedSeats: string[],
  reservedCount: number = 0,
): string[] => {
  const occupied = new Set(
    occupiedSeats
        .filter(
        (seat): seat is string =>
            typeof seat === "string" && seat.trim().length > 0,
        )
        .map((seat) => seat.toUpperCase()),
    );

  const availableSeats = seatMap[ticketClass].filter(
    (seat) => !occupied.has(seat),
  );

  // Đảm bảo còn đủ ghế cho các Booking Pending khác
  if (availableSeats.length < quantity + reservedCount) {
    throw new Error(`Not enough ${ticketClass} seats available`);
  }

  return shuffleSeats(availableSeats).slice(0, quantity);
};
