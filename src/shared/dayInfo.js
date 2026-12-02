// Sve sto znamo o jednom danu: nazivi, slava, crveno slovo, post. Radi i na serveru.
import { calendarYears, monthSerb } from "../components/Calendar/calendar-data/calendar-data";
import { getMonthHolidays, isRedLetter } from "./calendarEngine";

export const WEEKDAYS = [
  "Nedelja",
  "Ponedeljak",
  "Utorak",
  "Sreda",
  "Četvrtak",
  "Petak",
  "Subota",
];

const JULIAN_OFFSET_DAYS = 13;
const VALID_YEARS = calendarYears[0].item_list.map((item) => Number(item.title));

const pad = (n) => String(n).padStart(2, "0");

// "2026-11-21" <-> Date (lokalni datum, bez vremena)
export const dayParam = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export function parseDayParam(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? "");
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  if (!VALID_YEARS.includes(year)) return null;
  const date = new Date(year, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}

// "Sabor Svetog Arhangela Mihaila ... - Aranđelovdan" -> krupno "Aranđelovdan", sitno ostatak.
export function splitHeadline(title) {
  const parts = (title ?? "").split(/\s+-\s+/);
  if (parts.length < 2) return { big: title ?? "", small: null };
  return { big: parts[parts.length - 1], small: parts.slice(0, -1).join(" - ") };
}

export const formatDayMonth = (date) => `${date.getDate()}. ${monthSerb[date.getMonth()]}`;

// Praznik sa stalnim datumom ove godine; null ako je godina van podataka kalendara.
export function getDayInfoThisYear(month, day, now = new Date()) {
  const year = now.getFullYear();
  if (!VALID_YEARS.includes(year)) return null;
  return getDayInfo(new Date(year, month, day));
}

export function getDayInfo(date) {
  const item = getMonthHolidays(date.getFullYear(), date.getMonth())[date.getDate() - 1];
  const titles = (Array.isArray(item?.title) ? item.title : [item?.title]).filter(Boolean);
  const julian = new Date(date.getFullYear(), date.getMonth(), date.getDate() - JULIAN_OFFSET_DAYS);

  // Kod pokretnih praznika (Spasovdan, Trojice...) glavni praznik je u extraLabel.
  const feastInLabel = item?.mainTitle === false && item?.extraLabel;
  const headlineSource = feastInLabel ? item.extraLabel : titles[0];

  return {
    date,
    weekday: WEEKDAYS[date.getDay()],
    dayMonth: formatDayMonth(date),
    julian: formatDayMonth(julian),
    titles,
    others: feastInLabel ? titles : titles.slice(1), // svi nazivi osim glavnog
    headline: splitHeadline(headlineSource),
    extraLabel: feastInLabel ? null : (item?.extraLabel ?? null),
    slava: Boolean(item?.slava),
    red: isRedLetter(item, date) || (feastInLabel && item.strongClass === "redStrong"),
    post: item?.post === "post",
  };
}
