import { CARD_CONTENT_TYPE, CARD_SIZE, OG_ALT, renderCard } from "../../../src/og/renderCard";
import { PAGE_CARDS } from "../../../src/og/pageCards";

export const alt = OG_ALT;
export const size = CARD_SIZE;
export const contentType = CARD_CONTENT_TYPE;

// Naslov zavisi od godine, pa se slika osvezava jednom dnevno.
export const revalidate = 86400;

export default function Image() {
  return renderCard(PAGE_CARDS.zadusnice());
}
