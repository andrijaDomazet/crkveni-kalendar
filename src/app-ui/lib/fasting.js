import { daysBetween } from "./dates";
import { CALENDAR_YEARS } from "./content";
import {
  buildPostLookup,
  getEasterDay,
  getPetrovPostStart,
} from "../../shared/calendarEngine";

// Opisuje stanje posta za dati dan na osnovu postLookup iz CalendarProvider-a.
// Vraca { state: "period" | "weekday" | "none", name, end, next, count }.
function buildPeriods(year, lookup) {
  const ts = (y, m, d) => new Date(y, m, d).getTime();
  return [
    {
      name: "Božićni post",
      start: new Date(ts(year - 1, 10, 28)),
      end: new Date(lookup.bozicniPostEndTs),
    },
    {
      name: "Vaskršnji post",
      start: new Date(lookup.startEasterTs),
      end: new Date(lookup.endEasterTs),
    },
    {
      name: "Petrovski post",
      start: new Date(lookup.petrovPostStartTs),
      end: new Date(lookup.petrovPostEndTs),
    },
    {
      name: "Gospojinski post",
      start: new Date(lookup.gospojinskiPostStartTs),
      end: new Date(lookup.gospojinskiPostEndTs),
    },
    {
      name: "Božićni post",
      start: new Date(lookup.bozicniPostStartTs),
      end: new Date(ts(year + 1, 0, 6)),
    },
  ];
}

function lookupForYear(year) {
  const easterDay = getEasterDay(year);
  return buildPostLookup(year, easterDay, getPetrovPostStart(easterDay));
}

// Cetiri velika posta redom od zadatog dana: prvi je onaj koji traje ili sledeci počinje.
// Ide preko granice godine (npr. u decembru: Božićni, pa Vaskršnji sledece godine...).
export function getUpcomingFasts(today, count = 4) {
  const year = today.getFullYear();
  const years = [year, year + 1].filter((y) => CALENDAR_YEARS.includes(y));
  const seen = new Set();

  return years
    .flatMap((y) => buildPeriods(y, lookupForYear(y)))
    .filter((p) => {
      const key = p.start.getTime();
      if (seen.has(key)) return false; // Božićni post je u obe godine
      seen.add(key);
      return daysBetween(today, p.end) >= 0;
    })
    .sort((a, b) => a.start - b.start)
    .slice(0, count)
    .map((p) => ({ ...p, active: daysBetween(p.start, today) >= 0 }));
}

export function getFastingInfo(today, lookup, isFastingWeekday) {
  const periods = buildPeriods(today.getFullYear(), lookup);

  const current = periods.find(
    (p) => daysBetween(p.start, today) >= 0 && daysBetween(today, p.end) >= 0,
  );
  if (current) {
    return {
      state: "period",
      name: current.name,
      end: current.end,
      count: daysBetween(today, current.end),
    };
  }

  const next = periods.find((p) => daysBetween(today, p.start) > 0);
  const nextInfo = next
    ? { next, count: daysBetween(today, next.start) }
    : { next: null, count: 0 };

  return {
    state: isFastingWeekday ? "weekday" : "none",
    ...nextInfo,
  };
}
