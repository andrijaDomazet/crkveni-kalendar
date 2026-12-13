"use client";
import Link from "next/link";
import { useScriptContext } from "../../shared/ScriptProvider";
import { getMoonPhaseForDate } from "../../shared/moonPhaseLookup";
import { pageSharePayload } from "../../shared/share/payloads";
import MoonPhaseIcon from "../../UI/MoonPhaseIcon/MoonPhaseIcon";
import SlavaBadge from "../calendar/SlavaBadge";
import { calendarHref } from "../calendar/calendarHref";
import { CalendarIcon, ChevronRightIcon, CrossIcon } from "../icons/AppIcons";
import FollowButton from "../follow/FollowButton";
import { dayChoices } from "../follow/items";
import ShareButton from "../share/ShareButton";
import LinkList from "./LinkList";

const MOON_LABELS = {
  mlad: "Mlad mesec",
  prva: "Prva četvrt",
  pun: "Pun mesec",
  poslednja: "Poslednja četvrt",
};

// Jedan dan iz kalendara sa svim nazivima u celini.
// day: objekat iz getDayInfo (bez Date), ymd: [godina, mesec 0-11, dan] (Date se pravi ovde,
// da vremenska zona servera ne pomeri dan), articles: [{ href, title }] o prazniku,
// prev/next: { href, label } susednih dana (null na granici podataka), sharePath: /dan/YYYY-MM-DD/.
export default function DayScreen({ day, ymd, articles, prev, next, sharePath }) {
  const { cyr } = useScriptContext();
  const date = new Date(...ymd);
  const { headline, others } = day;
  const moon = getMoonPhaseForDate(date);

  return (
    <div className="app-screen">
      <Link href={calendarHref(date)} className="app-dayscreen__tocal">
        <CalendarIcon className="app-icon app-icon--sm" />
        <span>{cyr("U kalendaru")}</span>
        <ChevronRightIcon className="app-icon app-icon--sm" />
      </Link>

      <article className="app-card app-today app-dayscreen">
        <div className="app-today__dow">{cyr(day.weekday)}</div>
        <div className="app-today__day">{date.getDate()}</div>
        <div className="app-today__month">
          {cyr(`${day.dayMonth.split(" ")[1]} ${date.getFullYear()}.`)}
        </div>
        <div className="app-today__old">{cyr(`${day.julian} po starom kalendaru`)}</div>

        <div className="app-today__rule">
          <CrossIcon />
        </div>

        {(day.slava || day.red || day.post) && (
          <div className="app-dayscreen__badges">
            {day.slava && <SlavaBadge className="app-slava--today" />}
            {day.red && <span className="app-chip app-chip--red">{cyr("Crveno slovo")}</span>}
            {day.post && <span className="app-chip">{cyr("Post")}</span>}
          </div>
        )}

        <h2 className={`app-today__saint${day.red ? " is-red" : ""}`}>{cyr(headline.big)}</h2>
        {headline.small && <p className="app-dayscreen__small">{cyr(headline.small)}</p>}
        {day.extraLabel && <p className="app-dayscreen__small">{cyr(day.extraLabel)}</p>}

        {others.length > 0 && (
          <ul className="app-today__others">
            {others.map((title) => (
              <li key={title}>{cyr(title)}</li>
            ))}
          </ul>
        )}

        {moon && (
          <div className="app-today__moon">
            <MoonPhaseIcon phase={moon} size={18} color="currentColor" />
            {cyr(MOON_LABELS[moon])}
          </div>
        )}

        <div className="app-actions">
          <ShareButton
            getPayload={() =>
              pageSharePayload(`${headline.big}, ${day.dayMonth} ${date.getFullYear()}.`, sharePath, cyr)
            }
          />
          <FollowButton choices={dayChoices(date)} />
        </div>
      </article>

      {articles.length > 0 && <LinkList items={articles} />}

      <nav className="app-dayscreen__nav" aria-label={cyr("Susedni dani")}>
        {prev ? <Link href={prev.href}>{`‹ ${cyr(prev.label)}`}</Link> : <span />}
        {next ? <Link href={next.href}>{`${cyr(next.label)} ›`}</Link> : <span />}
      </nav>
    </div>
  );
}
