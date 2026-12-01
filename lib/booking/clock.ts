export const SHOP_TIME_ZONE = "Europe/London";

const shopFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: SHOP_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const shopParts = (instant: Date) => {
  const parts = shopFormat.formatToParts(instant);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    second: Number(get("second")),
  };
};

export const shopNow = (now = new Date()) => {
  const { year, month, day, hour, minute } = shopParts(now);

  return {
    date: `${year}-${month}-${day}`,
    minutes: hour * 60 + minute,
  };
};

export const shopTimeToUtc = (date: string, minutes: number) => {
  const [year, month, day] = date.split("-").map(Number);
  const wallClock = Date.UTC(
    year,
    month - 1,
    day,
    Math.floor(minutes / 60),
    minutes % 60,
  );

  const shop = shopParts(new Date(wallClock));
  const offset =
    Date.UTC(
      Number(shop.year),
      Number(shop.month) - 1,
      Number(shop.day),
      shop.hour,
      shop.minute,
      shop.second,
    ) - wallClock;

  return new Date(wallClock - offset);
};
