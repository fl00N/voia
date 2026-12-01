import { shopTimeToUtc } from "@/lib/booking/clock";
import type { Booking } from "@/lib/chat";
import { toMinutes } from "@/lib/utils";

const icsTime = (date: Date) =>
  date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

const icsText = (text: string) =>
  text.replace(/[\\;,]/g, (char) => `\\${char}`).replace(/\n/g, "\\n");

export const bookingTitle = (booking: Booking) =>
  `${booking.service.charAt(0).toUpperCase()}${booking.service.slice(1)} with ${booking.barber}`;

export const createBookingIcs = (booking: Booking) => {
  const title = icsText(bookingTitle(booking));
  const start = shopTimeToUtc(booking.isoDate, toMinutes(booking.time));
  const end = shopTimeToUtc(booking.isoDate, toMinutes(booking.endTime));

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Voia//Barber booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${booking.id}@voia`,
    `DTSTAMP:${icsTime(new Date())}`,
    `DTSTART:${icsTime(start)}`,
    `DTEND:${icsTime(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${icsText(`Booked with Voia. Price: ${booking.price}`)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${title}`,
    "TRIGGER:-PT1H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
};

export const downloadBookingIcs = (booking: Booking) => {
  const file = new Blob([createBookingIcs(booking)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = `voia-${booking.isoDate}-${booking.time.replace(":", "")}.ics`;
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
