"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouteContext } from "../../shared/RouteProvider";
import { useScriptContext } from "../../shared/ScriptProvider";
import { monthSerb } from "../../components/Calendar/calendar-data/calendar-data";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "../icons/AppIcons";
import MonthPicker from "./MonthPicker";
import WithMonthData from "../lib/WithMonthData";
import { CALENDAR_YEARS } from "../lib/content";
import MonthList from "./MonthList";

const FIRST_YEAR = CALENDAR_YEARS[0];
const LAST_YEAR = CALENDAR_YEARS[CALENDAR_YEARS.length - 1];

// Pocetni mesec: iz linka (?g=2027&m=maj, opciono &d=2 za dan) ili tekuci.
function initialView(params, today) {
  const year = Number(params.get("g"));
  const month = monthSerb.indexOf(params.get("m"));
  if (CALENDAR_YEARS.includes(year)) {
    const fallback = year === today.getFullYear() ? today.getMonth() : 0;
    const day = Number(params.get("d")) || null;
    return { year, month: month >= 0 ? month : fallback, day };
  }
  return { year: today.getFullYear(), month: today.getMonth() };
}

const shift = ({ year, month }, step) => {
  const index = year * 12 + month + step;
  return { year: Math.floor(index / 12), month: index % 12 };
};

const inRange = ({ year }) => year >= FIRST_YEAR && year <= LAST_YEAR;

export default function KalendarScreen() {
  const params = useSearchParams();
  const { currentDate } = useRouteContext();
  const { cyr } = useScriptContext();
  const [view, setView] = useState(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const queryKey = params.toString();
  useEffect(() => {
    if (currentDate) setView(initialView(new URLSearchParams(queryKey), currentDate));
  }, [currentDate, queryKey]);

  if (!view) {
    return (
      <div className="app-screen" aria-busy="true">
        <div className="app-card app-skeleton app-skeleton--tall" />
      </div>
    );
  }

  const prev = shift(view, -1);
  const next = shift(view, 1);

  // Novi mesec pocinje od vrha (u tekucem mesecu lista sama skroluje na danas).
  const goTo = (target) => {
    setPickerOpen(false);
    window.scrollTo(0, 0);
    setView(target);
  };

  return (
    <div className="app-screen">
      <div className="app-month-sticky">
        <div className="app-month-nav">
          <button
            type="button"
            className="app-month-nav__btn"
            aria-label={cyr("Prethodni mesec")}
            disabled={!inRange(prev)}
            onClick={() => goTo(prev)}
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            className="app-month-nav__title"
            aria-expanded={pickerOpen}
            aria-label={cyr("Izaberite mesec i godinu")}
            onClick={() => setPickerOpen((open) => !open)}
          >
            <span className="app-month-nav__month">
              {cyr(monthSerb[view.month])}
              <ChevronDownIcon className="app-icon app-icon--sm" />
            </span>
            <span className="app-month-nav__year">{view.year}.</span>
          </button>
          <button
            type="button"
            className="app-month-nav__btn"
            aria-label={cyr("Sledeći mesec")}
            disabled={!inRange(next)}
            onClick={() => goTo(next)}
          >
            <ChevronRightIcon />
          </button>
        </div>
        {pickerOpen && (
          <MonthPicker view={view} today={currentDate} onSelect={goTo} />
        )}
      </div>

      <WithMonthData key={`${view.year}-${view.month}`} year={view.year} month={view.month}>
        <MonthList focusDay={view.day} />
      </WithMonthData>
    </div>
  );
}
