import { ogImages } from "../../../src/og/ogMeta";
import SinglePost from "../../../src/containters/SinglePost/SinglePost";
import data from "../../../src/all__news.json";

function findArticle(slug) {
  return data.find((item) => {
    const t = item.title.toLowerCase().replace(/[čćžšđ,:\-?!.]/g, (c) =>
      ({ č: "c", ć: "c", ž: "z", š: "s", đ: "dj" }[c] || "")
    ).split(" ").join("-").replace(/--/g, "-");
    return t === slug;
  });
}

export function generateMetadata() {
  const article = findArticle("molitvenik");
  if (!article) return { title: "Molitvenik | crkveni-kalendar.net" };
  const title = article.title_2 || article.title;
  return {
    title,
    description: article.lead,
    alternates: { canonical: "/molitvenik/" },
    openGraph: {
      locale: "sr-RS",
      type: "article",
      title,
      siteName: "crkveni-kalendar.net",
      images: ogImages("/molitvenik/"),
      description: article.lead,
    },
  };
}

export default function MolitvenikPage() {
  return <SinglePost />;
}
