"use client";
import { useState } from "react";
import NavLink from "../../../UI/NavLink/NavLink";
import { useScriptContext } from "../../../shared/ScriptProvider";
import { monthHref, monthName } from "./drawerData";

const MONTHS = Array.from({ length: 12 }, (_, month) => month);

// Tekuca i sledeca godina. Linkovi svih meseci su uvek u HTML-u, i kad su skriveni.
export default function DrawerCalendar({ calendarYears, today }) {
  const { cyr } = useScriptContext();
  const [picked, setPicked] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const thisYear = today.getFullYear();
  const years = [thisYear, thisYear + 1].filter((year) => calendarYears.includes(year));
  const selected = picked ?? thisYear;

  return (
    <section className="drawer__section" data-section="meseci">
      <div className="drawer__head">
        <h2>{cyr("Kalendar")}</h2>
      </div>

      <div className="drawer__years">
        {years.map((year) => (
          <button
            key={year}
            type="button"
            aria-pressed={year === selected}
            onClick={() => {
              setPicked(year);
              setExpanded(true);
            }}
          >
            {year}.
          </button>
        ))}
      </div>

      {years.map((year) => (
        <div key={year} hidden={!expanded || year !== selected}>
          <ul className="drawer__months">
            {MONTHS.map((month) => (
              <li key={month}>
                <NavLink
                  to={monthHref(year, month)}
                  aria-current={
                    year === thisYear && month === today.getMonth() ? "date" : undefined
                  }
                >
                  {cyr(monthName(month))}
                </NavLink>
              </li>
            ))}
          </ul>
          <NavLink to={`/${year}/`} exact className="drawer__wholeYear">
            {cyr(`Kalendar za ${year}. godinu`)} ›
          </NavLink>
        </div>
      ))}

      <button
        type="button"
        className="drawer__more"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {cyr(expanded ? "Sakrij mesece" : "Svi meseci")}
        <i
          className={`fa-solid ${expanded ? "fa-chevron-up" : "fa-chevron-down"}`}
          aria-hidden="true"
        />
      </button>
    </section>
  );
}
