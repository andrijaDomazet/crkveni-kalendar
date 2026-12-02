// Tekst kartica za stalne stranice sajta (latinicom; na kartici je cirilica).
import { getDisplayYear } from "../shared/utility";

export const PAGE_CARDS = {
  home: () => ({
    kicker: "Pravoslavni kalendar",
    title: `Crkveni kalendar ${getDisplayYear()}.`,
    subtitle: "Svi praznici, slave i postovi u godini na jednom mestu",
  }),
  slave: () => ({
    kicker: "Krsne slave",
    title: "Kalendar srpskih slava",
    subtitle: "Sve slave po datumima, sa običajima i značenjem",
    footerPath: "/slave",
  }),
  imenoslov: () => ({
    kicker: "Imendani",
    title: "Imenoslov",
    subtitle: "Srpska imena i sveci po kojima se slavi imendan",
    footerPath: "/imenoslov",
  }),
  zadusnice: () => ({
    kicker: "Zadušnice",
    title: `Zadušnice ${getDisplayYear()}.`,
    subtitle: "Datumi zadušnica u godini i običaji",
    footerPath: "/zadusnice",
  }),
  mesec: () => ({
    kicker: "Mesečeve mene",
    title: "Mesečeve mene",
    subtitle: "Mlad i pun mesec i četvrti, po beogradskom vremenu",
    footerPath: "/meseceve-mene",
  }),
  post: () => ({
    kicker: "Post",
    title: "Hrišćanski post",
    subtitle: "Postovi u godini, pravila i posni dani",
    footerPath: "/hriscanski-post",
  }),
  year: (godina) => ({
    kicker: "Pravoslavni kalendar",
    title: `Crkveni kalendar ${godina}.`,
    subtitle: "Svi praznici, slave i postovi u godini na jednom mestu",
    footerPath: `/${godina}`,
  }),
  month: (godina, mesec) => ({
    kicker: "Pravoslavni kalendar",
    title: `${mesec.charAt(0).toUpperCase()}${mesec.slice(1)} ${godina}.`,
    subtitle: "Praznici, slave i posni dani u mesecu",
    footerPath: `/${godina}/${mesec}`,
  }),
  prayer: (title) => ({
    kicker: "Molitva",
    title,
    footerPath: "/molitvenik",
  }),
  molitvenik: () => ({
    kicker: "Molitve",
    title: "Molitvenik",
    subtitle: "Svakodnevne pravoslavne molitve",
    footerPath: "/molitvenik",
  }),
};
