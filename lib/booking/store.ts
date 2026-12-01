import { NeonDbError } from "@neondatabase/serverless";

import { sql } from "@/lib/db";
import { BookingError } from "./errors";
import { normalizePhone } from "./phone";
import type { Appointment, Barber, Service } from "./types";

type ServiceRow = Omit<Service, "price"> & { pricePence: number };

const toService = ({ pricePence, ...service }: ServiceRow): Service => ({
  ...service,
  price: pricePence / 100,
});

const appointmentColumns = sql`
  id,
  barber_id as "barberId",
  service_id as "serviceId",
  date::text as date,
  start_minute as start,
  end_minute as "end",
  customer_name as "customerName",
  customer_phone as "customerPhone"
`;

const rethrowOverlap = (error: unknown): never => {
  if (
    error instanceof NeonDbError &&
    error.constraint === "appointments_no_overlap"
  ) {
    throw new BookingError("That time isn't available");
  }
  throw error;
};

export const listServices = async () => {
  const rows = await sql`
    select id, name, duration_minutes as "durationMinutes", price_pence as "pricePence"
    from services
    order by duration_minutes, name
  `;
  return (rows as ServiceRow[]).map(toService);
};

export const getService = async (id: string) => {
  const [row] = await sql`
    select id, name, duration_minutes as "durationMinutes", price_pence as "pricePence"
    from services
    where id = ${id}
  `;
  return row ? toService(row as ServiceRow) : undefined;
};

export const listBarbers = async () => {
  const rows = await sql`select id, name from barbers order by id`;
  return rows as Barber[];
};

export const getBarber = async (id: string) => {
  const [row] = await sql`select id, name from barbers where id = ${id}`;
  return row as Barber | undefined;
};

export const listAppointments = async (barberId: string, date: string) => {
  const rows = await sql`
    select ${appointmentColumns}
    from appointments
    where barber_id = ${barberId} and date = ${date}
    order by start_minute
  `;
  return rows as Appointment[];
};

export const listUpcomingAppointmentsByPhone = async (
  phone: string,
  from: { date: string; minutes: number },
) => {
  const rows = await sql`
    select ${appointmentColumns}
    from appointments
    where phone_key = ${normalizePhone(phone)}
      and (date > ${from.date} or (date = ${from.date} and start_minute > ${from.minutes}))
    order by date, start_minute
  `;
  return rows as Appointment[];
};

export const getAppointmentByPhone = async (id: string, phone: string) => {
  const [row] = await sql`
    select ${appointmentColumns}
    from appointments
    where id = ${id} and phone_key = ${normalizePhone(phone)}
  `;
  return row as Appointment | undefined;
};

export const addAppointment = async (data: Omit<Appointment, "id">) => {
  try {
    const [row] = await sql`
      insert into appointments
        (barber_id, service_id, date, start_minute, end_minute, customer_name, customer_phone, phone_key)
      values
        (${data.barberId}, ${data.serviceId}, ${data.date}, ${data.start}, ${data.end}, ${data.customerName}, ${data.customerPhone}, ${normalizePhone(data.customerPhone)})
      returning id
    `;
    return { id: row.id as string, ...data };
  } catch (error) {
    return rethrowOverlap(error);
  }
};

export const moveAppointment = async (
  id: string,
  phone: string,
  to: { barberId: string; date: string; start: number; end: number },
) => {
  try {
    const [row] = await sql`
      update appointments
      set barber_id = ${to.barberId}, date = ${to.date}, start_minute = ${to.start}, end_minute = ${to.end}
      where id = ${id} and phone_key = ${normalizePhone(phone)}
      returning ${appointmentColumns}
    `;
    return row as Appointment | undefined;
  } catch (error) {
    return rethrowOverlap(error);
  }
};

export const deleteAppointment = async (id: string, phone: string) => {
  const rows = await sql`
    delete from appointments
    where id = ${id} and phone_key = ${normalizePhone(phone)}
    returning id
  `;
  return rows.length > 0;
};
