import { z } from "zod";

import { BookingError } from "@/lib/booking/errors";
import { rateLimit, type RateLimitName } from "@/lib/rate-limit";

export const createBookingRoute =
  <Schema extends z.ZodType, Result>(
    schema: Schema,
    action: (input: z.infer<Schema>) => Promise<Result>,
    limit: RateLimitName,
  ) =>
  async (request: Request) => {
    const limited = await rateLimit(request, limit);
    if (limited) return limited;

    const body = await request.json().catch(() => null);
    const input = schema.safeParse(body);

    if (!input.success) {
      return Response.json(
        { error: z.prettifyError(input.error) },
        { status: 400 },
      );
    }

    try {
      return Response.json(await action(input.data));
    } catch (error) {
      if (error instanceof BookingError) {
        return Response.json({ error: error.message }, { status: 409 });
      }

      console.error("Booking route error:", error);

      return Response.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }
  };
