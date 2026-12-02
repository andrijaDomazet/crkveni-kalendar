// Koja kartica pripada kojoj stranici sajta. Putanja je bez /og, npr. ["dan", "2026-12-03"].
import news from "../all__news.json";
import molitve from "../molitve.json";
import { calendarYears, monthSerb } from "../components/Calendar/calendar-data/calendar-data";
import { urlTitle2 } from "../shared/utility";
import { formatDayMonth, getDayInfo, getDayInfoThisYear, parseDayParam } from "../shared/dayInfo";
import { PAGE_CARDS } from "./pageCards";

const VALID_YEARS = calendarYears[0].item_list.map((item) => String(item.title));

const STATIC_PAGES = {
  slave: PAGE_CARDS.slave,
  imenoslov: PAGE_CARDS.imenoslov,
  zadusnice: PAGE_CARDS.zadusnice,
  "meseceve-mene": PAGE_CARDS.mesec,
  "hriscanski-post": PAGE_CARDS.post,
  molitvenik: PAGE_CARDS.molitvenik,
};

const flagBadges = (info) =>
  [
    info?.slava && { label: "Slava", filled: true },
    info?.red && { label: "Crveno slovo", filled: false },
  ].filter(Boolean);

function dayCard(datum) {
  const date = parseDayParam(datum);
  if (!date) return null;
  const day = getDayInfo(date);
  return {
    kicker: `${day.weekday} · ${day.dayMonth} ${date.getFullYear()}.`,
    title: day.headline.big,
    subtitle: day.headline.small ?? day.others.join(" · "),
    red: day.red,
    badges: flagBadges(day),
  };
}

function praznikCard(slug) {
  const article = news.find((item) => item.type === "praznik" && urlTitle2(item.title) === slug);
  if (!article) return null;
  const [month, day] = article.holidayDate ?? [];
  const info = article.holidayDate ? getDayInfoThisYear(month, day) : null;
  return {
    kicker: article.holidayDate ? formatDayMonth(new Date(2000, month, day)) : "Praznik",
    title: article.title,
    red: Boolean(info?.red),
    badges: flagBadges(info),
  };
}

function prayerCard(slug) {
  const prayer = molitve.find((item) => urlTitle2(item.title) === slug);
  return prayer ? PAGE_CARDS.prayer(prayer.title) : null;
}

// Vraca podatke za renderCard ili null ako stranica ne postoji.
export function cardForPath(segments = []) {
  const [first, second, ...rest] = segments;
  if (rest.length > 0) return null;
  if (!first) return PAGE_CARDS.home();
  if (!second) {
    if (STATIC_PAGES[first]) return STATIC_PAGES[first]();
    return VALID_YEARS.includes(first) ? PAGE_CARDS.year(first) : null;
  }
  if (first === "dan") return dayCard(second);
  if (first === "praznici") return praznikCard(second);
  if (first === "molitvenik") return prayerCard(second);
  if (VALID_YEARS.includes(first) && monthSerb.includes(second)) {
    return PAGE_CARDS.month(first, second);
  }
  return null;
}
