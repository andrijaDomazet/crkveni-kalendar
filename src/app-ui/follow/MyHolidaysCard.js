"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouteContext } from "../../shared/RouteProvider";
import { useScriptContext } from "../../shared/ScriptProvider";
import CountDown from "../today/CountDown";
import { MONTHS_SHORT, daysBetween } from "../lib/dates";
import { hrefFor, upcomingFollowed } from "./items";
import { useFollowing } from "./useFollowing";

// Toliko se vidi dok je kartica skupljena.
const VISIBLE = 3;

// Kartica na pocetnoj: praceni praznici od najblizeg. Bez praceneg nema kartice.
export default function MyHolidaysCard() {
  const { currentDate } = useRouteContext();
  const { cyr } = useScriptContext();
  const { items } = useFollowing();
  const [expanded, setExpanded] = useState(false);

  if (!currentDate) return null;
  const upcoming = upcomingFollowed(items, currentDate);
  if (upcoming.length === 0) return null;

  // Dugme zbog samo jednog skrivenog reda nema smisla.
  const collapsible = upcoming.length > VISIBLE + 1;
  const rows = collapsible && !expanded ? upcoming.slice(0, VISIBLE) : upcoming;

  return (
    <article className="app-card app-week app-week--follow">
      <div className="app-week__head">
        <h3>{cyr("Moji praznici")}</h3>
      </div>
      <ul className="app-week__rows">
        {rows.map(({ item, date }) => (
          <li key={item.id} className="app-week__row">
            <div className="app-week__date">
              <b>{date.getDate()}</b>
              <span>{cyr(MONTHS_SHORT[date.getMonth()])}</span>
            </div>
            <div className="app-week__text">
              <span className="app-week__main">{cyr(item.title)}</span>
            </div>
            <div className="app-week__flags">
              <CountDown prefix="za" days={daysBetween(currentDate, date)} />
            </div>
            <Link
              href={hrefFor(item, date)}
              className="app-week__hit"
              aria-label={cyr(item.title)}
            />
          </li>
        ))}
      </ul>
      {collapsible && (
        <button
          type="button"
          className="app-week__expand"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {cyr(expanded ? "Prikaži manje" : "Prikaži još")}
        </button>
      )}
    </article>
  );
}
