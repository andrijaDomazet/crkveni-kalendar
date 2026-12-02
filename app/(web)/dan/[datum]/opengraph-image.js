import { notFound } from "next/navigation";
import { CARD_CONTENT_TYPE, CARD_SIZE, OG_ALT, renderCard } from "../../../../src/og/renderCard";
import { getDayInfo, parseDayParam } from "../../../../src/shared/dayInfo";

export const alt = OG_ALT;
export const size = CARD_SIZE;
export const contentType = CARD_CONTENT_TYPE;

export default async function Image({ params }) {
  const { datum } = await params;
  const date = parseDayParam(datum);
  if (!date) notFound();
  const day = getDayInfo(date);

  return renderCard({
    kicker: `${day.weekday} · ${day.dayMonth} ${date.getFullYear()}.`,
    title: day.headline.big,
    subtitle: day.headline.small ?? day.others.join(" · "),
    footerPath: "",
    red: day.red,
    badges: [
      day.slava && { label: "Slava", filled: true },
      day.red && { label: "Crveno slovo", filled: false },
    ].filter(Boolean),
  });
}
