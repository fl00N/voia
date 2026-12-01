import { createBookingRoute } from "@/lib/ai/booking-route";
import { cancelInput, cancelMyBooking } from "@/lib/ai/tools";

export const POST = createBookingRoute(cancelInput, cancelMyBooking, "manage");
