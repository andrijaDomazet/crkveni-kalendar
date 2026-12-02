import { notFound } from "next/navigation";
import { calendarYears } from "../../../src/components/Calendar/calendar-data/calendar-data";
import { CARD_CONTENT_TYPE, CARD_SIZE, OG_ALT, renderCard } from "../../../src/og/renderCard";
import { PAGE_CARDS } from "../../../src/og/pageCards";

export const alt = OG_ALT;
export const size = CARD_SIZE;
export const contentType = CARD_CONTENT_TYPE;

const VALID_YEARS = calendarYears[0].item_list.map((item) => String(item.title));

export default async function Image({ params }) {
  const { godina } = await params;
  if (!VALID_YEARS.includes(godina)) notFound();
  return renderCard(PAGE_CARDS.year(godina));
}
