// Sta se salje kad neko podeli stranicu: naslov, tekst poruke i link ka sajtu.
// Delimo linkove ka sajtu (ne ka /app/), da se otvore svakome i imaju karticu u pregledu.
import { monthSerb } from "../../components/Calendar/calendar-data/calendar-data";
import { SITE_ORIGIN } from "../site";
import { dayParam } from "../dayInfo";

const TITLE = "Crkveni kalendar";

const displayTitle = (article) => article.title_2 || article.title;

export function praznikSharePayload(article, slug, cyr) {
  const [month, day] = article.holidayDate ?? [];
  const date = article.holidayDate ? `, ${day}. ${monthSerb[month]}` : "";
  return {
    title: cyr(displayTitle(article)),
    text: cyr(`${article.title}${date}`),
    url: `${SITE_ORIGIN}/praznici/${slug}/`,
  };
}

// Link vodi na stranicu tog dana, koja u Viberu ima karticu bas tog dana.
export function todaySharePayload(date, saint, cyr) {
  const day = `${date.getDate()}. ${monthSerb[date.getMonth()]}`;
  return {
    title: cyr(TITLE),
    text: cyr(saint ? `Danas je ${day}: ${saint}` : `Danas je ${day}`),
    url: `${SITE_ORIGIN}/dan/${dayParam(date)}/`,
  };
}

// Bilo koja stranica sajta: title je naslov, path npr. "/slave/".
export function pageSharePayload(title, path, cyr) {
  return {
    title: cyr(title),
    text: cyr(title),
    url: `${SITE_ORIGIN}${path}`,
  };
}
