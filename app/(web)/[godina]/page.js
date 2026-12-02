import { ogImages } from "../../../src/og/ogMeta";
import { notFound } from "next/navigation";
import KalendarGodina from "../../../src/containters/KalendarGodina/KalendarGodina";
import { calendarYears } from "../../../src/components/Calendar/calendar-data/calendar-data";

const VALID_YEARS = calendarYears[0].item_list.map((item) => String(item.title));

export function generateStaticParams() {
  return VALID_YEARS.map((godina) => ({ godina }));
}

export async function generateMetadata({ params }) {
  const { godina } = await params;
  if (!VALID_YEARS.includes(godina)) {
    return { title: "Stranica nije pronađena | crkveni-kalendar.net" };
  }
  const title = `Crkveni pravoslavni kalendar - ${godina}.`;
  const description = `Crkveni pravoslavni kalendar - ${godina} | Svi praznici, slave i posti u godini na jednom mestu.`;
  return {
    title,
    description,
    alternates: { canonical: `/${godina}/` },
    openGraph: {
      locale: "sr-RS",
      type: "website",
      title,
      siteName: "crkveni-kalendar.net",
      images: ogImages(`/${godina}/`),
      description,
    },
  };
}

export default async function KalendarGodinaPage({ params }) {
  const { godina } = await params;
  if (!VALID_YEARS.includes(godina)) {
    notFound();
  }
  return <KalendarGodina />;
}
