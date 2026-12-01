
import Home from "../../src/containters/Home/Home";
import { options } from "../../src/shared/shared";
import { getDisplayYear } from "../../src/shared/utility";

export function generateMetadata() {
  const year = getDisplayYear();
  const title = `Crkveni kalendar ${year} | Црквени календар ${year}`;
  const description = `Crkveni pravoslavni kalendar ${year} | Svi praznici, slave i posti u godini na jednom mestu`;
  const pics = options[0].social.pics;
  return {
    title,
    description,
    alternates: { canonical: "/" },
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

export default function HomePage() {
  return <Home />;
}
