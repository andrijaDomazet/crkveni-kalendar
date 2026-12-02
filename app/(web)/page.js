import { ogImages } from "../../src/og/ogMeta";
import Home from "../../src/containters/Home/Home";
import { getDisplayYear } from "../../src/shared/utility";

export function generateMetadata() {
  const year = getDisplayYear();
  const title = `Crkveni kalendar ${year} | Црквени календар ${year}`;
  const description = `Crkveni pravoslavni kalendar ${year} | Svi praznici, slave i posti u godini na jednom mestu`;
  return {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      locale: "sr-RS",
      type: "website",
      title,
      siteName: "crkveni-kalendar.net",
      images: ogImages("/"),
      description,
    },
  };
}

export default function HomePage() {
  return <Home />;
}
