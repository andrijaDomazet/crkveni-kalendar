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
  const article = findArticle("imenoslov");
  if (!article) return { title: "Imenoslov | crkveni-kalendar.net" };
  const title = article.title_2 || article.title;
  return {
    title,
    description: article.lead,
    alternates: { canonical: "/imenoslov/" },
    openGraph: {
      locale: "sr-RS",
      type: "article",
      title,
      siteName: "crkveni-kalendar.net",
      images: ogImages("/imenoslov/"),
      description: article.lead,
    },
  };
}

export default function ImenoslovPage() {
  return <SinglePost />;
}
