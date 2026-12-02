import { ogImages } from "../../../../src/og/ogMeta";
import { notFound } from "next/navigation";
import Dan from "../../../../src/containters/Dan/Dan";
import { getDayInfo, parseDayParam } from "../../../../src/shared/dayInfo";
import { monthSerb } from "../../../../src/components/Calendar/calendar-data/calendar-data";

// Stranice dana sluze za deljenje (kartica u Viberu); Google ih ne indeksira.
function load(datum) {
  const date = parseDayParam(datum);
  if (!date) return null;
  const { date: _date, ...day } = getDayInfo(date);
  return { ...day, year: date.getFullYear(), month: date.getMonth() };
}

export async function generateMetadata({ params }) {
  const { datum } = await params;
  const day = load(datum);
  if (!day) return { title: "Stranica nije pronađena | crkveni-kalendar.net" };

  const title = `${day.dayMonth} ${day.year}. - ${day.headline.big} | Crkveni kalendar`;
  const description = [day.headline.small, ...day.others].filter(Boolean).join(", ");
  return {
    title,
    description: description || title,
    robots: { index: false, follow: true },
    alternates: { canonical: `/dan/${datum}/` },
    openGraph: {
      locale: "sr-RS",
      type: "article",
      title: `${day.headline.big}, ${day.dayMonth} ${day.year}.`,
      siteName: "crkveni-kalendar.net",
      images: ogImages(`/dan/${datum}/`),
      description: description || undefined,
    },
  };
}

export default async function DanPage({ params }) {
  const { datum } = await params;
  const day = load(datum);
  if (!day) notFound();
  const monthName = monthSerb[day.month];
  return (
    <Dan
      day={day}
      monthHref={`/${day.year}/${monthName}/`}
      monthName={monthName}
      sharePath={`/dan/${datum}/`}
    />
  );
}
