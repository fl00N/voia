# Voia

An AI receptionist for a barbershop. Customers can book, move or cancel an appointment by **chatting** or **calling** Voia, which checks the shop's live diary and makes the booking itself.

> A personal learning project, not a production service.

## Features

- **Chat booking.** Gemini replies in a chat window and uses tools to check availability and make bookings. Free times appear as tappable slots, and every booking gets a confirmation card.
- **Voice calls.** Talk to Voia in the browser through the Gemini Live API. Voice uses the same booking tools as chat.
- **Manage bookings.** Customers can find, cancel or reschedule an appointment with the phone number they booked with.
- **Add to calendar.** Download any booking as an `.ics` file, with a reminder one hour before.
- **No double bookings.** A Postgres rule rejects overlapping appointments for the same barber, even when two requests arrive at the same moment.
- **Rate limiting.** Per-visitor limits protect the AI and booking routes.
- **Live data on the home page.** Services, prices, barbers and opening hours come straight from the database.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| UI | Tailwind CSS 4, shadcn/ui (Base UI) |
| AI | Vercel AI SDK 7 (`ai`, `@ai-sdk/react`, `@ai-sdk/google`) |
| Models | `gemini-3.5-flash-lite` for chat, `gemini-3.8-live` for voice |
| Database | Neon Postgres via `@neondatabase/serverless` |
| Validation | zod |
