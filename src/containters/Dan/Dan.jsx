"use client";
import Link from "next/link";
import { useScriptContext } from "../../shared/ScriptProvider";
import { pageSharePayload } from "../../shared/share/payloads";
import WebShare from "../../components/Share/WebShare";
import "./Dan.scss";

// Jedan dan iz kalendara. Ovde stizu ljudi koji su dobili link preko "Podeli".
// day: obican objekat iz getDayInfo (bez Date), monthHref/monthName: link na ceo mesec,
// sharePath: adresa ove stranice (za "Podeli").
export default function Dan({ day, monthHref, monthName, sharePath }) {
  const { cyr } = useScriptContext();
  const { headline, others } = day;

  return (
    <div className="dan">
      <article className="dan-card">
        <div className="dan-card__kicker">
          {cyr(`${day.weekday} · ${day.dayMonth} ${day.year}.`)}
        </div>
        <div className="dan-card__old">{cyr(`${day.julian} po starom kalendaru`)}</div>

        {(day.slava || day.red || day.post) && (
          <div className="dan-card__badges">
            {day.slava && <span className="dan-badge dan-badge--slava">{cyr("Slava")}</span>}
            {day.red && <span className="dan-badge dan-badge--red">{cyr("Crveno slovo")}</span>}
            {day.post && <span className="dan-badge">{cyr("Post")}</span>}
          </div>
        )}

        <h1 className={`dan-card__title${day.red ? " is-red" : ""}`}>{cyr(headline.big)}</h1>
        {headline.small && <p className="dan-card__small">{cyr(headline.small)}</p>}

        {day.extraLabel && <p className="dan-card__extra">{cyr(day.extraLabel)}</p>}

        {others.length > 0 && (
          <ul className="dan-card__others">
            {others.map((title) => (
              <li key={title}>{cyr(title)}</li>
            ))}
          </ul>
        )}

        <div className="dan-card__links">
          <Link href={monthHref} className="dan-btn dan-btn--primary">
            {cyr(`Kalendar za ${monthName}`)}
          </Link>
        </div>

        <WebShare
          className="dan-card__share"
          payload={pageSharePayload(
            `${headline.big}, ${day.dayMonth} ${day.year}.`,
            sharePath,
            cyr,
          )}
        />
      </article>
    </div>
  );
}
