import { notFound } from "next/navigation";
import data from "../../../../src/all__news.json";
import { urlTitle2 } from "../../../../src/shared/utility";
import { formatDayMonth, getDayInfoThisYear } from "../../../../src/shared/dayInfo";
import { CARD_CONTENT_TYPE, CARD_SIZE, OG_ALT, renderCard } from "../../../../src/og/renderCard";

export const alt = OG_ALT;
export const size = CARD_SIZE;
export const contentType = CARD_CONTENT_TYPE;

export default async function Image({ params }) {
  const { slug } = await params;
  const article = data.find(
    (item) => item.type === "praznik" && urlTitle2(item.title) === slug,
  );
  if (!article) notFound();

  const [month, day] = article.holidayDate ?? [];
  const info = article.holidayDate ? getDayInfoThisYear(month, day) : null;

  return renderCard({
    kicker: article.holidayDate ? formatDayMonth(new Date(2000, month, day)) : "Praznik",
    title: article.title,
    footerPath: "",
    red: Boolean(info?.red),
    badges: [
      info?.slava && { label: "Slava", filled: true },
      info?.red && { label: "Crveno slovo", filled: false },
    ].filter(Boolean),
  });
}
