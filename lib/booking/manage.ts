import { shopNow } from "./clock";
import { BookingError } from "./errors";
import { getAvailableSlots } from "./slots";
import {
  deleteAppointment,
  getAppointmentByPhone,
  getBarber,
  getService,
  listUpcomingAppointmentsByPhone,
  moveAppointment,
} from "./store";

const notFound = () =>
  new BookingError("No upcoming booking found for that phone number");

export const findBookings = (phone: string) =>
  listUpcomingAppointmentsByPhone(phone, shopNow());

const getUpcomingBooking = async (id: string, phone: string) => {
  const appointment = await getAppointmentByPhone(id, phone);
  if (!appointment) throw notFound();

  const now = shopNow();
  const started =
    appointment.date < now.date ||
    (appointment.date === now.date && appointment.start <= now.minutes);

  if (started) {
    throw new BookingError("That booking has already started");
  }

  return appointment;
};

export const cancelBooking = async (id: string, phone: string) => {
  const appointment = await getUpcomingBooking(id, phone);

  if (!(await deleteAppointment(id, phone))) throw notFound();

  return appointment;
};

export const rescheduleBooking = async (input: {
  id: string;
  phone: string;
  date: string;
  start: number;
  barberId?: string;
}) => {
  const appointment = await getUpcomingBooking(input.id, input.phone);
  const barberId = input.barberId ?? appointment.barberId;

  const [service, barber] = await Promise.all([
    getService(appointment.serviceId),
    getBarber(barberId),
  ]);

  if (!service) throw new BookingError("That service doesn't exist");
  if (!barber) throw new BookingError("That barber doesn't exist");

  const slots = await getAvailableSlots({
    barberId,
    date: input.date,
    durationMinutes: service.durationMinutes,
    ignoreAppointmentId: appointment.id,
  });

  if (!slots.includes(input.start)) {
    throw new BookingError("That time isn't available");
  }

  const moved = await moveAppointment(appointment.id, input.phone, {
    barberId,
    date: input.date,
    start: input.start,
    end: input.start + service.durationMinutes,
  });

  if (!moved) throw notFound();

  return moved;
};
