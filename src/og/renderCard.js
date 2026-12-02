// Pravi PNG karticu za deljenje. Tekst se pise latinicom, a na kartici je cirilica
// (podrazumevano pismo sajta), osim adrese sajta.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { latinToCyrillic } from "../shared/latinToCyrillic";
import ShareCard, { CARD_SIZE } from "./ShareCard";

export const SITE_HOST = "crkveni-kalendar.net";
export const OG_ALT = "Crkveni kalendar";
export { CARD_SIZE };
export const CARD_CONTENT_TYPE = "image/png";

const FONT_DIR = path.join(process.cwd(), "src", "og", "fonts");
let fontsPromise;

function loadFonts() {
  fontsPromise ??= Promise.all([
    readFile(path.join(FONT_DIR, "NotoSerif-Bold.ttf")),
    readFile(path.join(FONT_DIR, "NotoSans-Bold.ttf")),
  ]).then(([serif, sans]) => [
    { name: "Noto Serif", data: serif, weight: 700, style: "normal" },
    { name: "Noto Sans", data: sans, weight: 700, style: "normal" },
  ]);
  return fontsPromise;
}

const cyr = (text) => (text ? latinToCyrillic(text) : text);
const upper = (text) => (text ? cyr(text).toUpperCase() : text);

// kicker, title, subtitle: latinicom. footerPath: npr. "/slave" (prikazuje se uz adresu sajta).
// badges: [{ label, filled }] latinicom.
export async function renderCard({ kicker, title, subtitle, footerPath = "", badges = [], red = false }) {
  return new ImageResponse(
    (
      <ShareCard
        brand={upper("Crkveni kalendar")}
        kicker={upper(kicker)}
        title={cyr(title)}
        subtitle={cyr(subtitle)}
        footer={`${SITE_HOST}${footerPath}`}
        badges={badges.map((badge) => ({ ...badge, label: upper(badge.label) }))}
        red={red}
      />
    ),
    { ...CARD_SIZE, fonts: await loadFonts() },
  );
}

// Za stranice koje uvek imaju istu karticu (slave, imenoslov...).
export const staticCard = (card) => () => renderCard(card);
