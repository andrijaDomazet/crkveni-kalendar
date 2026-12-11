"use client";
import { useEffect, useRef } from "react";
import { useRouteContext } from "../../shared/RouteProvider";
import { useCalendarContext } from "../../shared/CalendarProvider";
import { monthSerb } from "../../components/Calendar/calendar-data/calendar-data";
import { splitIntoWeeks } from "../lib/dates";
import DayRow from "./DayRow";

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

// Dani meseca koji je trenutno u CalendarProvider-u (vidi WithMonthData),
// podeljeni po sedmicama: svaka sedmica (pon-ned) je svoja kartica.
// focusDay: dan iz pretrage na koji se skroluje i koji se uokviri (inace danasnji).
export default function MonthList({ focusDay = null }) {
  const { currentDate } = useRouteContext();
  const { holidays } = useCalendarContext();
  const listRef = useRef(null);

  useEffect(() => {
    const selector = focusDay ? "[data-focus='true']" : "[data-today='true']";
    listRef.current?.querySelector(selector)?.scrollIntoView({ block: "center" });
  }, [holidays, focusDay]);

  const weeks = splitIntoWeeks(holidays, (item) => item.date);

  return (
    <div ref={listRef} className="app-month-weeks">
      {weeks.map((week) => (
        <ul
          key={week[0].date.getTime()}
          className="app-card app-week__rows app-month"
        >
          {week.map((item) => (
            <DayRow
              key={item.date.getTime()}
              date={item.date}
              item={item}
              isToday={!!currentDate && sameDay(item.date, currentDate)}
              isFocus={item.date.getDate() === focusDay}
              markSunday
              returnTo={`/app/kalendar/?g=${item.date.getFullYear()}&m=${monthSerb[item.date.getMonth()]}&d=${item.date.getDate()}`}
            />
          ))}
        </ul>
      ))}
    </div>
  );
}
