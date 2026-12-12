"use client";
import Link from "next/link";
import { useScriptContext } from "../../../shared/ScriptProvider";
import { MONTHS_SHORT } from "../../lib/dates";
import PraznikImage from "./PraznikImage";

// Praznik koji prvi dolazi: velika kartica sa slikom i uvodom.
export default function PraznikHero({ item }) {
  const { cyr } = useScriptContext();
  return (
    <Link href={item.href} className="app-card app-story app-story--hero">
      <PraznikImage src={item.image}>
        <span className="app-story__badge">
          <b>{item.day}</b>
          <span>{cyr(MONTHS_SHORT[item.month])}</span>
        </span>
      </PraznikImage>
      <div className="app-story__text">
        <span className="app-story__when">{cyr(item.when)}</span>
        <h2>{cyr(item.title)}</h2>
        {item.lead && <p>{cyr(item.lead)}</p>}
        <span className="app-story__more">{cyr("Pročitajte priču ›")}</span>
      </div>
    </Link>
  );
}
