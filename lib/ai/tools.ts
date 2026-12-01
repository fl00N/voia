import { tool } from "ai";
import { z } from "zod";

import { BookingError } from "@/lib/booking/errors";
import {
  cancelBooking,
  findBookings,
  rescheduleBooking,
} from "@/lib/booking/manage";
import { formatPrice } from "@/lib/booking/money";
import { createBooking, getAvailableSlots } from "@/lib/booking/slots";
import {
  getBarber,
  getService,
  listBarbers,
  listServices,
} from "@/lib/booking/store";
import type { Appointment, Barber, Service } from "@/lib/booking/types";
import { toMinutes, toTime } from "../utils";

const findServiceAndBarber = async (serviceId: string, barberId: string) => {
  const [service, barber] = await Promise.all([
    getService(serviceId),
    getBarber(barberId),
  ]);

  if (!service) {
    throw new BookingError("That service doesn't exist");
  }

  if (!barber) {
    throw new BookingError("That barber doesn't exist");
  }

  return { service, barber };
};

const toBookingResult = (
  appointment: Appointment,
  service: Service,
  barber: Barber,
) => ({
  id: appointment.id,
  service: service.name,
  barber: barber.name,
  date: appointment.date,
  time: toTime(appointment.start),
  end: toTime(appointment.end),
  price: formatPrice(service.price),
});

const describeAppointment = async (appointment: Appointment) => {
  const { service, barber } = await findServiceAndBarber(
    appointment.serviceId,
    appointment.barberId,
  );
  return toBookingResult(appointment, service, barber);
};

const serviceId = z
  .string()
  .min(1)
  .describe("Service id from the services list in your instructions");

const barberId = z
  .string()
  .min(1)
  .describe("Barber id from the barbers list in your instructions");

const date = z.iso
  .date()
  .describe("Appointment date as YYYY-MM-DD in the shop's local time");

const time = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
  .describe(
    "Start time as 24-hour HH:MM, exactly as returned by getAvailableSlots",
  );

const phone = z
  .string()
  .min(7)
  .describe("The phone number the booking was made with");

const bookingId = z.uuid().describe("Booking id from findMyBookings");

export const slotsInput = z.object({ serviceId, barberId, date });

export const bookingInput = z.object({
  serviceId,
  barberId,
  date,
  time,
  customerName: z.string().min(1).describe("Customer's full name"),
  customerPhone: z
    .string()
    .min(7)
    .describe("Customer's phone number, including country code"),
});

export const findBookingsInput = z.object({ phone });

export const cancelInput = z.object({ bookingId, phone });

export const rescheduleInput = z.object({
  bookingId,
  phone,
  date,
  time,
  barberId: barberId
    .optional()
    .describe("New barber id, only if the customer wants a different barber"),
});

export const findSlots = async ({
  serviceId,
  barberId,
  date,
}: z.infer<typeof slotsInput>) => {
  const { service, barber } = await findServiceAndBarber(serviceId, barberId);

  const slots = await getAvailableSlots({
    barberId,
    date,
    durationMinutes: service.durationMinutes,
  });

  return {
    service: service.name,
    barber: barber.name,
    date,
    times: slots.map(toTime),
  };
};

export const bookAppointment = async ({
  serviceId,
  barberId,
  date,
  time,
  customerName,
  customerPhone,
}: z.infer<typeof bookingInput>) => {
  const { service, barber } = await findServiceAndBarber(serviceId, barberId);

  const appointment = await createBooking({
    serviceId,
    barberId,
    date,
    start: toMinutes(time),
    customerName,
    customerPhone,
  });

  return toBookingResult(appointment, service, barber);
};

export const findMyBookings = async ({
  phone,
}: z.infer<typeof findBookingsInput>) => {
  const [appointments, services, barbers] = await Promise.all([
    findBookings(phone),
    listServices(),
    listBarbers(),
  ]);

  return {
    bookings: appointments.flatMap((appointment) => {
      const service = services.find((s) => s.id === appointment.serviceId);
      const barber = barbers.find((b) => b.id === appointment.barberId);
      return service && barber
        ? [toBookingResult(appointment, service, barber)]
        : [];
    }),
  };
};

export const cancelMyBooking = async ({
  bookingId,
  phone,
}: z.infer<typeof cancelInput>) =>
  describeAppointment(await cancelBooking(bookingId, phone));

export const rescheduleMyBooking = async ({
  bookingId,
  phone,
  date,
  time,
  barberId,
}: z.infer<typeof rescheduleInput>) =>
  describeAppointment(
    await rescheduleBooking({
      id: bookingId,
      phone,
      date,
      start: toMinutes(time),
      barberId,
    }),
  );

export const tools = {
  getAvailableSlots: tool({
    description:
      "Get the free start times for a service with one barber on one date. Call this before offering any time. If the customer has no preferred barber, call it once for each barber.",
    inputSchema: slotsInput,
    execute: (input) => findSlots(input),
  }),
  createBooking: tool({
    description:
      "Book an appointment. Only call this after the customer picked a time returned by getAvailableSlots, gave their name and phone number, and confirmed the service, barber, date and time.",
    inputSchema: bookingInput,
    execute: (input) => bookAppointment(input),
  }),
  findMyBookings: tool({
    description:
      "Look up the customer's upcoming bookings by the phone number they booked with. Call this before cancelling or moving a booking.",
    inputSchema: findBookingsInput,
    execute: (input) => findMyBookings(input),
  }),
  cancelBooking: tool({
    description:
      "Cancel one of the customer's bookings. Only call this after findMyBookings, once the customer has clearly confirmed which booking to cancel.",
    inputSchema: cancelInput,
    execute: (input) => cancelMyBooking(input),
  }),
  rescheduleBooking: tool({
    description:
      "Move one of the customer's bookings to a new date and time, and optionally to another barber. Check the new time with getAvailableSlots first, and only call this once the customer has confirmed the change.",
    inputSchema: rescheduleInput,
    execute: (input) => rescheduleMyBooking(input),
  }),
};
