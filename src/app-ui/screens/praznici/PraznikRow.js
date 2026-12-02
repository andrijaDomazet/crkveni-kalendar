"use client";
import Link from "next/link";
import { useScriptContext } from "../../../shared/ScriptProvider";
import PraznikImage from "./PraznikImage";

// Kompaktan red: slicica, datum i koliko je ostalo, naslov.
export default function PraznikRow({ item }) {
  const { cyr } = useScriptContext();
  return (
    <Link href={item.href} className="app-card app-story app-story--row">
      <PraznikImage src={item.image} size="thumb" />
      <div className="app-story__text">
        <span className="app-story__when">
          {cyr(`${item.date} · ${item.when.toLowerCase()}`)}
        </span>
        <h2>{cyr(item.title)}</h2>
      </div>
    </Link>
  );
}
