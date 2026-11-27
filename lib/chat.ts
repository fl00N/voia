import type { bookAppointment } from "@/lib/ai/tools";

export const MAX_MESSAGE_LENGTH = 100;

export type Booking = {
  service: string;
  barber: string;
  date: string;
  time: string;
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
    service: result.service,
    barber: result.barber,
    date: formatDate(result.date),
    time: result.time,
    price: result.price,
  };
}
