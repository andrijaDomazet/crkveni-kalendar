import { CARD_CONTENT_TYPE, CARD_SIZE, OG_ALT, renderCard } from "../../../src/og/renderCard";
import { PAGE_CARDS } from "../../../src/og/pageCards";

export const alt = OG_ALT;
export const size = CARD_SIZE;
export const contentType = CARD_CONTENT_TYPE;

export default function Image() {
  return renderCard(PAGE_CARDS.molitvenik());
}
