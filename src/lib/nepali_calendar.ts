import NepaliDate from "nepali-datetime";

const nepalTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kathmandu",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

// today's English date in Nepal, no matter where the visitor is
function getNepalToday() {
  const parts = nepalTime.formatToParts(new Date());
  const read = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);

  return { year: read("year"), month: read("month"), day: read("day") };
}

function getNepaliDate(daysFromToday: number): string {
  const { year, month, day } = getNepalToday();
  const date = new Date(Date.UTC(year, month - 1, day + daysFromToday));

  return NepaliDate.fromEnglishDate(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
    12,
  ).format("YYYY/MM/DD");
}

export function getTodayInNepali(): string {
  return getNepaliDate(0);
}

export function getTomorrowInNepali(): string {
  return getNepaliDate(1);
}