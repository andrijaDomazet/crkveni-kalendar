import { dayParam, getDayInfo, parseDayParam, splitHeadline } from "../../shared/dayInfo";
import { getMonthHolidays } from "../../shared/calendarEngine";
import { CALENDAR_YEARS } from "../lib/content";
import { daysBetween } from "../lib/dates";
import { MOVABLE, easterOf, movableDate } from "../lib/movable";
import { getUpcomingZadusnice } from "../lib/zadusnice";

// Prati se praznik po imenu, ne dan (cuva se na telefonu):
//   fixed:     stalan datum                  { id, kind, title, month, day }
//   movable:   zavisi od Vaskrsa             { id, kind, title, offset }
//   label:     Materice i Oci (po nedelji)   { id, kind, title, label }
//   zadusnice: cela serija zadusnica         { id, kind, title }
export const ZADUSNICE_ITEM = { id: "zadusnice", kind: "zadusnice", title: "Zadušnice" };

const LABEL_HOLIDAYS = ["Materice", "Oci (Paterice)"];
const LAZAREVA_LABEL = "Lazareva subota (Vrbica)";
const LAZAREVA_OFFSET = -8;

const slug = (text) => text.toLowerCase().replace(/[^a-zčćžšđ0-9]+/g, "-");

const fixedItem = (month, day, title) => ({
  id: `f-${month}-${day}-${slug(title)}`,
  kind: "fixed",
  title,
  month,
  day,
});

const movableItem = (offset, title) => ({ id: `m-${offset}`, kind: "movable", title, offset });

const labelItem = (label) => ({ id: `l-${slug(label)}`, kind: "label", title: label, label });

const movableTitle = (offset, fallback) =>
  MOVABLE.find(([value]) => value === offset)?.[1] ?? splitHeadline(fallback).big;

const easterOffset = (date) => {
  const easter = easterOf(date.getFullYear());
  return easter ? daysBetween(easter, date) : null;
};

// Od Cveti do Vaskrsnog utorka kalendar umesto svetaca pokazuje pokretne praznike.
const isEasterWindow = (offset) => offset !== null && offset >= -7 && offset <= 2;

// Praznik na jednostavnom dugmetu (clanak, zadusnice) u istom obliku kao izbor za dan.
export const singleChoice = (item) => [{ item, label: item.title }];

// Sve sto se moze pratiti tog dana: [{ item, label }], label kako pise na ekranu dana.
export function dayChoices(date) {
  const info = getDayInfo(date);
  const offset = easterOffset(date);
  const feastInLabel = info.others.length === info.titles.length; // Spasovdan, Trojice...
  const holyDays = isEasterWindow(offset);

  const named = (title, movable) =>
    movable
      ? movableItem(offset, movableTitle(offset, title))
      : fixedItem(date.getMonth(), date.getDate(), title);

  const choices = [
    { item: named(info.headline.big, feastInLabel || holyDays), label: info.headline.big },
    ...info.others.map((title) => ({ item: named(title, holyDays), label: title })),
  ];

  const extra = info.extraLabel;
  if (extra === LAZAREVA_LABEL) {
    choices.push({ item: movableItem(LAZAREVA_OFFSET, extra), label: extra });
  } else if (LABEL_HOLIDAYS.includes(extra)) {
    choices.push({ item: labelItem(extra), label: extra });
  } else if (extra?.startsWith("Zadušnice")) {
    choices.push({ item: ZADUSNICE_ITEM, label: extra });
  }

  return choices.filter(
    (choice, index) => choices.findIndex((other) => other.item.id === choice.item.id) === index,
  );
}

// Izbor za stalan datum, iz prve godine u kojoj ga ne prekrivaju vaskrsnji dani.
function fixedChoices(month, day, now = new Date()) {
  const year = CALENDAR_YEARS.find(
    (value) =>
      value >= now.getFullYear() && !isEasterWindow(easterOffset(new Date(value, month, day))),
  );
  return year === undefined ? [] : dayChoices(new Date(year, month, day));
}

// Reci koje ne razlikuju jednog svetitelja od drugog.
const GENERIC_WORD = /^(svet|prepodobn|velikomučen|mučeni|apostol|presvet|zimski|letnji)/;

// Koreni imena (prvih pet slova), da se upare Nikola i Nikoljdan.
const stems = (text) =>
  text
    .toLowerCase()
    .split(/[^a-zčćžšđ]+/)
    .filter((word) => word.length > 2 && !GENERIC_WORD.test(word))
    .map((word) => word.slice(0, 5));

// Izbor koji po imenu najvise lici na naslov; ako nijedan, glavni praznik dana.
function matchChoice(choices, title) {
  const wanted = stems(title);
  const score = (choice) => {
    const words = stems(`${choice.label} ${choice.item.title}`);
    return wanted.filter((stem) => words.includes(stem)).length;
  };
  return choices.reduce(
    (best, choice) => (score(choice) > score(best) ? choice : best),
    choices[0],
  );
}

// Clanak o prazniku prati svog svetitelja na svoj datum; bez datuma nema dugmeta.
export function praznikItem(article) {
  const [month, day] = article?.holidayDate ?? [];
  if (month === undefined) return null;
  return matchChoice(fixedChoices(month, day), article.title)?.item ?? null;
}

// Stari zapis (id samo po datumu) prevodi se na praznik po imenu.
export function upgradeItem(item) {
  if (item.kind !== "fixed" || !/^f-\d+-\d+$/.test(item.id)) return item;
  return matchChoice(fixedChoices(item.month, item.day), item.title)?.item ?? item;
}

function nextLabelDate(label, today) {
  for (let step = 0; step <= 13; step++) {
    const first = new Date(today.getFullYear(), today.getMonth() + step, 1);
    if (!CALENDAR_YEARS.includes(first.getFullYear())) break;
    const match = getMonthHolidays(first.getFullYear(), first.getMonth()).find(
      (entry) => entry.extraLabel === label && daysBetween(today, entry.date) >= 0,
    );
    if (match) return match.date;
  }
  return null;
}

// Prvi datum (danas ili kasnije) na koji pada praceni praznik; null ako se ne zna.
export function nextDate(item, today) {
  if (item.kind === "zadusnice") return getUpcomingZadusnice(today, 1)[0]?.date ?? null;
  if (item.kind === "label") return nextLabelDate(item.label, today);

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
