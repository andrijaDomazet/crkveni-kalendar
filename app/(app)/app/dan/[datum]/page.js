import { notFound } from "next/navigation";
import DayScreen from "../../../../../src/app-ui/screens/DayScreen";
import { dayParam, getDayInfo, parseDayParam } from "../../../../../src/shared/dayInfo";
import { addDays } from "../../../../../src/app-ui/lib/dates";
import { getPrazniciOnDate, slugOf } from "../../../../../src/app-ui/lib/content";
import { monthSerb } from "../../../../../src/components/Calendar/calendar-data/calendar-data";

export const metadata = { title: "Dan | Crkveni kalendar" };

// Susedni dan; null ako je van godina koje kalendar pokriva.
function neighbour(date, offset) {
  const other = addDays(date, offset);
  if (!parseDayParam(dayParam(other))) return null;
  return {
    href: `/app/dan/${dayParam(other)}/`,
    label: `${other.getDate()}. ${monthSerb[other.getMonth()].slice(0, 3)}`,
  };
}

export default async function AppDayPage({ params }) {
  const { datum } = await params;
  const date = parseDayParam(datum);
  if (!date) notFound();

  const { date: _date, ...day } = getDayInfo(date);
  const articles = getPrazniciOnDate(date.getMonth(), date.getDate()).map((praznik) => ({
    href: `/app/praznici/${slugOf(praznik.title)}/`,
    title: `Pročitajte više: ${praznik.title}`,
  }));

  return (
    <DayScreen
      day={day}
      ymd={[date.getFullYear(), date.getMonth(), date.getDate()]}
      articles={articles}
      prev={neighbour(date, -1)}
      next={neighbour(date, 1)}
      sharePath={`/dan/${datum}/`}
    />
  );
}
