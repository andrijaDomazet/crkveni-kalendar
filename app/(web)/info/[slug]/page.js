import { notFound } from "next/navigation";
import SimplePage from "../../../../src/containters/SimplePage/SimplePage";
import { infoText } from "../../../../src/shared/shared";

const VALID_SLUGS = ["o-nama", "pravila-koriscenja", "politika-privatnosti"];

export function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const index = VALID_SLUGS.indexOf(slug);
  if (index === -1) {
    return { title: "Stranica nije pronađena | crkveni-kalendar.net" };
  }
  const title = infoText[index][0];
  return {
    title: `${title} | crkveni-kalendar.net`,
    alternates: { canonical: `/info/${slug}/` },
  };
}

export default async function InfoPage({ params }) {
  const { slug } = await params;
  if (!VALID_SLUGS.includes(slug)) {
    notFound();
  }
  return <SimplePage />;
}
