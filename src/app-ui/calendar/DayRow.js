"use client";
import { Fragment } from "react";
import Link from "next/link";
import { useScriptContext } from "../../shared/ScriptProvider";
import { dayParam } from "../../shared/dayInfo";
import { ChevronRightIcon } from "../icons/AppIcons";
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
  const { main, others } = splitTitles(item?.title);
  const moon = getMoonPhaseForDate(date);
  const red = isRedLetter(item, date);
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
      <div className="app-week__text">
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
        {item?.extraLabel && (
          <span className={`app-week__extra${extraClass(item)}`}>
            {cyr(item.extraLabel)}
          </span>
        )}
      </div>
      <div className="app-week__flags">
        {moon && <MoonPhaseIcon phase={moon} size={16} color="currentColor" />}
        {item?.post === "post" && <span className="app-chip">{cyr("Post")}</span>}
        <ChevronRightIcon className="app-icon app-icon--sm app-week__chev" />
      </div>
      <Link
        href={`/app/dan/${dayParam(date)}/`}
        className="app-week__hit"
        onClick={() => returnTo && window.history.replaceState(null, "", returnTo)}
        aria-label={cyr(`${main}, ${date.getDate()}. ${MONTHS_GEN[date.getMonth()]}`)}
      />
    </li>
  );
}
