"use client";
import { useState } from "react";
import { useScriptContext } from "../../shared/ScriptProvider";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons/AppIcons";
import { CALENDAR_YEARS } from "../lib/content";
import { MONTHS_SHORT } from "../lib/dates";

const FIRST_YEAR = CALENDAR_YEARS[0];
const LAST_YEAR = CALENDAR_YEARS[CALENDAR_YEARS.length - 1];
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// Panel za brz skok: godina strelicama, pa dodir na mesec.
export default function MonthPicker({ view, today, onSelect }) {
  const { cyr } = useScriptContext();
  const [year, setYear] = useState(view.year);

  return (
    <div className="app-card app-picker">
      <div className="app-picker__years">
        <button
          type="button"
          className="app-month-nav__btn"
          aria-label={cyr("Prethodna godina")}
          disabled={year <= FIRST_YEAR}
          onClick={() => setYear(year - 1)}
        >
          <ChevronLeftIcon />
        </button>
        <b aria-live="polite">{year}.</b>
        <button
          type="button"
          className="app-month-nav__btn"
          aria-label={cyr("Sledeća godina")}
          disabled={year >= LAST_YEAR}
          onClick={() => setYear(year + 1)}
        >
          <ChevronRightIcon />
        </button>
      </div>

      <div className="app-picker__months">
        {MONTHS_SHORT.map((name, month) => {
          const selected = year === view.year && month === view.month;
          const current =
            year === today.getFullYear() && month === today.getMonth();
          return (
            <button
              key={name}
              type="button"
              className={`app-picker__month${selected ? " is-on" : ""}${current ? " is-now" : ""}`}
              aria-pressed={selected}
              onClick={() => onSelect({ year, month })}
            >
              {cyr(capitalize(name))}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="app-picker__today"
        onClick={() =>
          onSelect({ year: today.getFullYear(), month: today.getMonth() })
        }
      >
        {cyr("Vratite na danas")}
      </button>
    </div>
  );
}
