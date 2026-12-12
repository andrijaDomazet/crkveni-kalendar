"use client";
import Link from "next/link";
import { useRouteContext } from "../../shared/RouteProvider";
import { useScriptContext } from "../../shared/ScriptProvider";
import CountDown from "../today/CountDown";
import { MONTHS_SHORT, daysBetween } from "../lib/dates";
import { hrefFor, upcomingFollowed } from "./items";
import { useFollowing } from "./useFollowing";

// Kartica na pocetnoj: praceni praznici od najblizeg. Bez praceneg nema kartice.
export default function MyHolidaysCard() {
  const { currentDate } = useRouteContext();
  const { cyr } = useScriptContext();
  const { items } = useFollowing();

  if (!currentDate) return null;
  const upcoming = upcomingFollowed(items, currentDate);
  if (upcoming.length === 0) return null;

  return (
    <article className="app-card app-week">
      <div className="app-week__head">
        <h3>{cyr("Moji praznici")}</h3>
      </div>
      <ul className="app-week__rows">
        {upcoming.map(({ item, date }) => (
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
    </article>
  );
}
