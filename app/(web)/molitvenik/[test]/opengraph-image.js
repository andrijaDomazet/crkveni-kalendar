import { notFound } from "next/navigation";
import molitve from "../../../../src/molitve.json";
import { urlTitle2 } from "../../../../src/shared/utility";
import { CARD_CONTENT_TYPE, CARD_SIZE, OG_ALT, renderCard } from "../../../../src/og/renderCard";
import { PAGE_CARDS } from "../../../../src/og/pageCards";

export const alt = OG_ALT;
export const size = CARD_SIZE;
export const contentType = CARD_CONTENT_TYPE;

export default async function Image({ params }) {
  const { test } = await params;
  const prayer = molitve.find((item) => urlTitle2(item.title) === test);
  if (!prayer) notFound();
  return renderCard(PAGE_CARDS.prayer(prayer.title));
}
