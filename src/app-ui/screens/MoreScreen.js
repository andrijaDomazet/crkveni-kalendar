"use client";
import Link from "next/link";
import { useScriptContext } from "../../shared/ScriptProvider";
import {
  BowlIcon,
  CandleIcon,
  ChevronRightIcon,
  GearIcon,
  MoonIcon,
  PersonIcon,
  StarIcon,
} from "../icons/AppIcons";

const TILES = [
  { href: "/app/praznici/", title: "Praznici", Icon: StarIcon },
  { href: "/app/postovi/", title: "Hrišćanski post", Icon: BowlIcon },
  { href: "/app/zadusnice/", title: "Zadušnice", Icon: CandleIcon },
  { href: "/app/mesec/", title: "Mesečeve mene", Icon: MoonIcon },
  { href: "/app/imenoslov/", title: "Imenoslov", Icon: PersonIcon, wide: true },
];

const FOOTER_LINKS = [
  { href: "/app/info/o-nama/", title: "O nama" },
  { href: "/app/info/pravila-koriscenja/", title: "Pravila korišćenja" },
  { href: "/app/info/politika-privatnosti/", title: "Privatnost" },
];

// Sadrzaj su plocice, Podesavanja zaseban red, a pravne stranice sitni linkovi na dnu.
export default function MoreScreen() {
  const { cyr } = useScriptContext();

  return (
    <div className="app-screen app-more">
      <div className="app-tiles">
        {TILES.map(({ href, title, Icon, wide }) => (
          <Link
            key={href}
            href={href}
            className={`app-card app-tile${wide ? " app-tile--wide" : ""}`}
          >
            <Icon />
            <span>{cyr(title)}</span>
          </Link>
        ))}
      </div>

      <div className="app-more__bottom">
        <Link href="/app/podesavanja/" className="app-card app-setting">
          <GearIcon />
          <span className="app-setting__text">
            <b>{cyr("Podešavanja")}</b>
            <small>{cyr("Tema, veličina slova, pismo")}</small>
          </span>
          <ChevronRightIcon className="app-icon app-icon--sm" />
        </Link>

        <nav className="app-foot">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {cyr(link.title)}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
