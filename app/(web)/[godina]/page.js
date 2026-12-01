import { notFound } from "next/navigation";
import KalendarGodina from "../../../src/containters/KalendarGodina/KalendarGodina";
import { options } from "../../../src/shared/shared";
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
  const pics = options[0].social.pics;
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
      images: [{ url: pics, width: 640, height: 480 }],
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
