const weekdays = { open: 600, close: 1080 };
const weekends = { open: 600, close: 960 };

export const hoursFor = (date: string) => {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  return day === 0 || day === 6 ? weekends : weekdays;
};

export const weeklyHours = [
  { days: "Monday – Friday", ...weekdays },
  { days: "Saturday – Sunday", ...weekends },
];
