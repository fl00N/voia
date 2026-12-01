import type { bookAppointment } from "@/lib/ai/tools";

export const MAX_MESSAGE_LENGTH = 100;

export type Booking = {
  id: string;
  service: string;
  barber: string;
  date: string;
  isoDate: string;
  time: string;
  endTime: string;
  price: string;
};

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function toBooking(
  result: Awaited<ReturnType<typeof bookAppointment>>,
): Booking {
  return {
    id: result.id,
    service: result.service,
    barber: result.barber,
    date: formatDate(result.date),
    isoDate: result.date,
    time: result.time,
    endTime: result.end,
    price: result.price,
  };
}
