import { dayParam, parseDayParam } from "../../shared/dayInfo";
import { daysBetween } from "../lib/dates";
import { MOVABLE, movableDate } from "../lib/movable";
import { getUpcomingZadusnice } from "../lib/zadusnice";

// Sta se moze pratiti (cuva se na telefonu):
//   fixed:     praznik sa stalnim datumom { id, kind, title, month, day }
//   movable:   zavisi od Vaskrsa           { id, kind, title, offset }
//   zadusnice: cela serija zadusnica       { id, kind, title }
export const ZADUSNICE_ITEM = { id: "zadusnice", kind: "zadusnice", title: "Zadušnice" };

export const fixedItem = (month, day, title) => ({
  id: `f-${month}-${day}`,
  kind: "fixed",
  title,
  month,
  day,
});

const movableItem = (offset, title) => ({ id: `m-${offset}`, kind: "movable", title, offset });

// Dan iz kalendara: pokretni praznik ako je taj dan Vaskrs + pomeraj, inace stalni datum.
export function dayItem(date, title) {
  const match = MOVABLE.find(([offset]) => {
    const moving = movableDate(date.getFullYear(), offset);
    return moving && daysBetween(moving, date) === 0;
  });
  return match
    ? movableItem(match[0], match[1])
    : fixedItem(date.getMonth(), date.getDate(), title);
}

// Clanak o prazniku prati se po svom datumu; bez datuma nema dugmeta.
export function praznikItem(article) {
  const [month, day] = article?.holidayDate ?? [];
  return month === undefined ? null : fixedItem(month, day, article.title);
}

// Prvi datum (danas ili kasnije) na koji pada praceni praznik; null ako se ne zna.
export function nextDate(item, today) {
  if (item.kind === "zadusnice") return getUpcomingZadusnice(today, 1)[0]?.date ?? null;

  const year = today.getFullYear();
  const candidates = [year, year + 1].map((y) => {
    if (item.kind === "movable") return movableDate(y, item.offset);
    const date = new Date(y, item.month, item.day);
    return date.getMonth() === item.month ? date : null; // 29. februar u prostoj godini
  });
  return candidates.find((date) => date && daysBetween(today, date) >= 0) ?? null;
}

// Gde vodi dodir: ekran dana, a za zadusnice njihova stranica.
export function hrefFor(item, date) {
  if (item.kind === "zadusnice") return "/app/zadusnice/";
  const param = dayParam(date);
  return parseDayParam(param) ? `/app/dan/${param}/` : "/app/kalendar/";
}

// Praceni praznici sa datumom, od najblizeg.
export function upcomingFollowed(items, today) {
  return items
    .map((item) => ({ item, date: nextDate(item, today) }))
    .filter((entry) => entry.date)
    .sort((a, b) => a.date - b.date);
}
