// Slika koja se vidi uz link u Viberu, WhatsApp-u, Facebook-u (1200x630).
// Pise se za next/og (Satori): samo inline stilovi i flex raspored.
export const CARD_SIZE = { width: 1200, height: 630 };

const COLORS = {
  bg: "#f4eee5",
  brand: "#732639",
  onBrand: "#fbf3e6",
  text: "#2a1d20",
  muted: "#6b5a5e",
  red: "#d62424",
  gold: "#c99a2e",
};

const SERIF = "Noto Serif";
const SANS = "Noto Sans";

// Duzi naslov -> manja slova, da uvek stane u dva-tri reda.
function titleSize(text) {
  const n = text.length;
  if (n <= 14) return 100;
  if (n <= 24) return 86;
  if (n <= 36) return 72;
  if (n <= 52) return 60;
  return 50;
}

const clip = (text, max) =>
  text && text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

function Cross() {
  return (
    <svg width="34" height="40" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5v19M9 5.5h6M6.5 10h11M9.5 18l5-2.6"
        stroke={COLORS.gold}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Badge({ label, filled }) {
  return (
    <div
      style={{
        display: "flex",
        padding: filled ? "10px 24px" : "8px 22px",
        borderRadius: 999,
        fontSize: 24,
        letterSpacing: 3,
        background: filled ? COLORS.brand : "transparent",
        color: filled ? COLORS.onBrand : COLORS.red,
        border: filled ? "none" : `3px solid ${COLORS.red}`,
      }}
    >
      {label}
    </div>
  );
}

// brand, kicker, title, subtitle, footer: gotovi tekstovi (vec u zeljenom pismu).
// badges: [{ label, filled }], red: naslov crvenim slovom.
export default function ShareCard({ brand, kicker, title, subtitle, footer, badges = [], red = false }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: COLORS.bg,
        borderTop: `28px solid ${COLORS.brand}`,
        padding: "48px 80px 44px",
        fontFamily: SANS,
        color: COLORS.text,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontSize: 28,
          letterSpacing: 4,
          color: COLORS.brand,
        }}
      >
        <Cross />
        {brand}
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
        }}
      >
        {kicker && (
          <div style={{ display: "flex", fontSize: 30, letterSpacing: 5, color: COLORS.brand }}>
            {kicker}
          </div>
        )}
        <div
          style={{
            display: "flex",
            fontFamily: SERIF,
            fontSize: titleSize(title),
            lineHeight: 1.12,
            color: red ? COLORS.red : COLORS.text,
            maxWidth: 1040,
            justifyContent: "center",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              display: "flex",
              fontSize: 32,
              lineHeight: 1.4,
              color: COLORS.muted,
              maxWidth: 960,
              justifyContent: "center",
            }}
          >
            {clip(subtitle, 110)}
          </div>
        )}
        {badges.length > 0 && (
          <div style={{ display: "flex", gap: 16, marginTop: 6 }}>
            {badges.map((badge) => (
              <Badge key={badge.label} {...badge} />
            ))}
          </div>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", fontSize: 28, color: COLORS.brand }}>
        {footer}
      </div>
    </div>
  );
}
