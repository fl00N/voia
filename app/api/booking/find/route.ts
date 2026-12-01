import { createBookingRoute } from "@/lib/ai/booking-route";
import { findBookingsInput, findMyBookings } from "@/lib/ai/tools";

export const POST = createBookingRoute(
  findBookingsInput,
  findMyBookings,
  "manage",
);
