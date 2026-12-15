import WebDocument from "../../src/shared/WebDocument";

export const metadata = {
  metadataBase: new URL("https://crkveni-kalendar.net"),
  verification: {
    google: "B0KDDVUOGlx-VYWnVEmissm4bwysllkE_eyBTwEC27w",
  },
};

// Stranice se osvezavaju jednom dnevno, da "Uskoro" u meniju ne zastari.
export const revalidate = 86400;

export default function WebLayout({ children }) {
  return <WebDocument>{children}</WebDocument>;
}
