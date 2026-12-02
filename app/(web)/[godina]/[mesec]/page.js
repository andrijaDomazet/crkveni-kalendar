import { ogImages } from "../../../../src/og/ogMeta";
import { notFound } from "next/navigation";
import Kalendar from "../../../../src/containters/Kalendar/Kalendar";
import { options } from "../../../../src/shared/shared";
import { calendarYears } from "../../../../src/components/Calendar/calendar-data/calendar-data";

const MONTHS = [
  "januar",
  "februar",
  "mart",
  "april",
  "maj",
  "jun",
  "jul",
  "avgust",
  "septembar",
  "oktobar",
  "novembar",
  "decembar",
];

const VALID_YEARS = calendarYears[0].item_list.map((item) => String(item.title));

export function generateStaticParams() {
  const params = [];
  VALID_YEARS.forEach((godina) => {
    MONTHS.forEach((mesec) => {
      params.push({ godina, mesec });
    });
  });
  return params;
}

export async function generateMetadata({ params }) {
  const { godina, mesec } = await params;
  if (!VALID_YEARS.includes(godina) || !MONTHS.includes(mesec)) {
    return { title: "Stranica nije pronađena | crkveni-kalendar.net" };
  }
  const post = options[1].social2;
  const title = `Crkveni pravoslavni kalendar - ${mesec.toUpperCase()} ${godina}`;
  const description = `Crkveni pravoslavni kalendar - ${mesec.toUpperCase()} ${godina}${post.lead} za ${mesec} ${godina}. godine`;
  return {
    title,
    description,
    alternates: { canonical: `/${godina}/${mesec}/` },
    openGraph: {
      locale: "sr-RS",
      type: "article",
      title,
      siteName: "crkveni-kalendar.net",
      images: ogImages(`/${godina}/${mesec}/`),
      description,
    },
  };
}

export default async function KalendarPage({ params }) {
  const { godina, mesec } = await params; // ✅ await params
  if (!VALID_YEARS.includes(godina) || !MONTHS.includes(mesec)) {
    notFound();
  }
  return <Kalendar godina={godina} mesec={mesec} />;
}
