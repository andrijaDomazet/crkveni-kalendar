import { ogImages } from "../../../../src/og/ogMeta";
import { notFound } from "next/navigation";
import SinglePost2 from "../../../../src/containters/SinglePost/SinglePost2";
import molitve from "../../../../src/molitve.json";
import { urlTitle2 } from "../../../../src/shared/utility";

export function generateStaticParams() {
  return molitve.map((item) => ({ test: urlTitle2(item.title) }));
}

export async function generateMetadata({ params }) {
  const { test } = await params;
  const prayer = molitve.find((item) => urlTitle2(item.title) === test);
  if (!prayer) {
    return { title: "Stranica nije pronađena | crkveni-kalendar.net" };
  }
  const title = prayer.title_2 || prayer.title;
  return {
    title,
    description: `${title}, tekst molitve: ${prayer.lead}`,
    alternates: { canonical: `/molitvenik/${test}/` },
    openGraph: {
      locale: "sr-RS",
      type: "article",
      title,
      siteName: "crkveni-kalendar.net",
      images: ogImages(`/molitvenik/${test}/`),
      description: `${title}, tekst molitve: ${prayer.lead}`,
    },
  };
}

export default async function MolitvaPage({ params }) {
  const { test } = await params;
  const prayer = molitve.find((item) => urlTitle2(item.title) === test);
  if (!prayer) {
    notFound();
  }
  return <SinglePost2 />;
}
