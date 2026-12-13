"use client";
import { Fragment } from "react";
import Link from "next/link";
import { useScriptContext } from "../../shared/ScriptProvider";
import { dayParam } from "../../shared/dayInfo";
import { isBlackDay, isRedLetter } from "../../shared/calendarEngine";
import { getMoonPhaseForDate } from "../../shared/moonPhaseLookup";
import MoonPhaseIcon from "../../UI/MoonPhaseIcon/MoonPhaseIcon";
import { MONTHS_GEN, WEEKDAYS_SHORT, splitTitles } from "../lib/dates";
import SlavaBadge from "./SlavaBadge";

const extraClass = (item) =>
  item.strongClass === "redStrong"
    ? " is-red"
    : item.strongClass === "blackStrong"
      ? " is-black"
      : "";

// Sta ide u red. Dani sa dodatkom (Zadusnice, Materice, poklade...) prikazuju glavni naziv
// i dodatak, da se dodatak nikad ne odsece. Kod pokretnih praznika (Spasovdan, Trojice...)
// praznik je u extraLabel, pa ide prvi, kao na ekranu dana.
function rowContent(date, item) {
  const { main, others } = splitTitles(item?.title);
  const extra = item?.extraLabel ?? null;
  const red = isRedLetter(item, date);

  if (extra && item.mainTitle === false) {
    return {
      main: extra,
      others: [main, ...others].filter(Boolean),
      extra: null,
      red: red || item.strongClass === "redStrong",
    };
  }
  return { main, others: extra ? [] : others, extra, red };
}

// Jedan dan u listi: datum, praznik(i), oznaka posta i faza Meseca.
// Ceo red je dodirljiv i otvara ekran dana sa svim nazivima.
// markSunday: nedelja dobija bold oznaku (koristi se u kalendaru meseca).
// returnTo: adresa na koju se vracamo sa ekrana dana (kalendar tada ostaje na istom mesecu i danu).
export default function DayRow({
  date,
  item,
  isToday = false,
  isFocus = false,
  markSunday = false,
  returnTo = null,
}) {
  const { cyr } = useScriptContext();
  const { main, others, extra, red } = rowContent(date, item);
  const moon = getMoonPhaseForDate(date);
  const sunday = markSunday && date.getDay() === 0;

  return (
    <li
      className={`app-week__row${isToday ? " is-today" : ""}${red ? " is-red" : ""}${isFocus ? " is-focus" : ""}${sunday ? " is-sunday" : ""}`}
      data-today={isToday ? "true" : undefined}
      data-focus={isFocus ? "true" : undefined}
    >
      <div className="app-week__date">
        <b>{date.getDate()}</b>
        <span>{cyr(WEEKDAYS_SHORT[date.getDay()])}</span>
      </div>
      <div className={`app-week__text${extra ? " has-extra" : ""}`}>
        <span className={`app-week__main${isBlackDay(main) ? " is-black" : ""}`}>
          {item?.slava && <SlavaBadge />}
          {cyr(main)}
        </span>
        {others.length > 0 && (
          <span className="app-week__others">
            {others.map((title, index) => (
              <Fragment key={title}>
                {index > 0 && " · "}
                <span className={isBlackDay(title) ? "is-black" : undefined}>
                  {cyr(title)}
                </span>
              </Fragment>
            ))}
          </span>
        )}
        {extra && <span className={`app-week__extra${extraClass(item)}`}>{cyr(extra)}</span>}
      </div>
      <div className="app-week__flags">
        {moon && <MoonPhaseIcon phase={moon} size={16} color="currentColor" />}
        {item?.post === "post" && <span className="app-chip">{cyr("Post")}</span>}
      </div>
      <Link
        href={`/app/dan/${dayParam(date)}/`}
        className="app-week__hit"
        onClick={() => returnTo && window.history.replaceState(null, "", returnTo)}
        aria-label={cyr(
          `${[main, extra].filter(Boolean).join(", ")}, ${date.getDate()}. ${MONTHS_GEN[date.getMonth()]}`,
        )}
      />
    </li>
  );
}
