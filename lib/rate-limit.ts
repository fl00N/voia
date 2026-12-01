import { sql } from "@/lib/db";

const limits = {
  chat: {
    max: 20,
    windowSeconds: 60,
    message: "You're sending messages too quickly. Please wait a minute.",
  },
  call: {
    max: 5,
    windowSeconds: 600,
    message:
      "Too many calls in a short time. Please try again in a few minutes.",
  },
  slots: {
    max: 60,
    windowSeconds: 60,
    message: "Too many availability checks. Please wait a minute.",
  },
  book: {
    max: 5,
    windowSeconds: 600,
    message: "Too many booking attempts. Please try again in a few minutes.",
  },
  manage: {
    max: 10,
    windowSeconds: 600,
    message: "Too many booking lookups. Please try again in a few minutes.",
  },
};

export type RateLimitName = keyof typeof limits;

const clientIp = (request: Request) =>
  request.headers.get("x-real-ip") ??
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
  "local";

export const rateLimit = async (request: Request, name: RateLimitName) => {
  const { max, windowSeconds, message } = limits[name];
  const windowMs = windowSeconds * 1000;
  const windowStart = Math.floor(Date.now() / windowMs) * windowMs;

  const [row] = await sql`
    insert into rate_limits (key, window_start, count)
    values (${`${name}:${clientIp(request)}`}, ${new Date(windowStart).toISOString()}, 1)
    on conflict (key, window_start) do update set count = rate_limits.count + 1
    returning count
  `;

  if (Math.random() < 0.01) {
    await sql`delete from rate_limits where window_start < now() - interval '1 day'`;
  }

  if (row.count <= max) return null;

  const retryAfter = Math.ceil((windowStart + windowMs - Date.now()) / 1000);

  return Response.json(
    { error: message },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
};
