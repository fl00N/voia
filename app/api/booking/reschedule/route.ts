import { createBookingRoute } from "@/lib/ai/booking-route";
import { rescheduleInput, rescheduleMyBooking } from "@/lib/ai/tools";

export const POST = createBookingRoute(
  rescheduleInput,
  rescheduleMyBooking,
  "manage",
);
