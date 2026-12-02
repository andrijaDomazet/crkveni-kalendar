import { cardForPath } from "../../../../src/og/cardForPath";
import { renderCard } from "../../../../src/og/renderCard";

// Slika kartice za deljenje: /og/ (naslovna), /og/slave/, /og/dan/2026-12-03/ ...
export async function GET(_request, { params }) {
  const { path = [] } = await params;
  const card = cardForPath(path);
  if (!card) return new Response("Not found", { status: 404 });
  return renderCard(card);
}
