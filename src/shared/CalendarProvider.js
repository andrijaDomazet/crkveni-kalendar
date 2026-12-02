"use client";
import { createContext, useContext, useMemo } from "react";
import { useRouteContext } from "./RouteProvider";
import { calendarYears } from "../components/Calendar/calendar-data/calendar-data";
import {
  buildPostLookup,
  computeMonthHolidays,
  getEasterDay,
  getPetrovPostStart,
  getSundaysBeforeChristmas,
  getTargetSundayBeforeChristmas,
  makeSetPostDays,
} from "./calendarEngine";
import { toMidnightTs } from "./utility";

const CalendarContext = createContext();
export const useCalendarContext = () => useContext(CalendarContext);

// Samo povezuje rutu sa racunanjem kalendara; sama logika je u calendarEngine.js.
export const CalendarProvider = ({ children }) => {
  const { pageYear, pageMonth, currentDate } = useRouteContext();
  const yearIndex = useMemo(() => {
    return calendarYears[0].item_list.findIndex(
      (item) => item.title === pageYear,
    );
  }, [pageYear]);

  const easterDay = useMemo(() => getEasterDay(pageYear), [pageYear]);

  const petrovPostStartDate = useMemo(
    () => getPetrovPostStart(easterDay),
    [pageYear],
  );

  const postLookup = useMemo(
    () => buildPostLookup(pageYear, easterDay, petrovPostStartDate),
    [pageYear, easterDay],
  );

  const setPostDays = useMemo(() => makeSetPostDays(postLookup), [postLookup]);

  // 1. holidays useMemo
  const holidays = useMemo(
    () =>
      computeMonthHolidays({
        year: pageYear,
        month: pageMonth,
        currentDate,
        easterDay,
        setPostDays,
      }),
    [pageYear, pageMonth, currentDate],
  );

  // 3. todayHoliday — null check
  const todayHoliday = useMemo(
    () =>
      currentDate
        ? holidays.find(
            (h) => toMidnightTs(h.date) === toMidnightTs(currentDate),
          )
        : null,
    [holidays, currentDate],
  );
  const getDynamicHolidays = useMemo(() => {
    return (monthIndex) => {
      const dynamic = [];
      const add = (date, label) => {
        if (date.getMonth() === monthIndex) {
          dynamic.push({
            day: date.getDate(),
            label: `${label} (${date.getDate()}.)`,
          });
        }
      };

      add(new Date(pageYear, 0, 14), "Obrezanje Gospodnje");
      add(easterDay, "Vaskrs");

      const lazareva = new Date(easterDay);
      lazareva.setDate(easterDay.getDate() - 8);
      add(lazareva, "Lazareva subota");

      const cveti = new Date(easterDay);
      cveti.setDate(easterDay.getDate() - 7);
      add(cveti, "Cveti");

      const spasovdan = new Date(easterDay);
      spasovdan.setDate(easterDay.getDate() + 39);
      add(spasovdan, "Spasovdan");

      const trojice = new Date(easterDay);
      trojice.setDate(easterDay.getDate() + 49);
      add(trojice, "Trojice");

      add(new Date(postLookup.startEasterTs), "Početak Vaskršnjeg posta");
      add(new Date(petrovPostStartDate), "Početak Petrovskog posta");
      add(new Date(pageYear, 7, 14), "Početak Gospojinskog posta");
      add(new Date(pageYear, 10, 28), "Početak Božićnog posta");

      // Materice
      add(getTargetSundayBeforeChristmas(pageYear), "Materice");

      // Oci (Paterice)
      getSundaysBeforeChristmas(pageYear).forEach((d) =>
        add(d, "Oci - Paterice"),
      );

      // Zadušnice
      if (yearIndex !== -1) {
        const zadusnice = calendarYears[0].item_list[yearIndex]?.tableNum;
        if (zadusnice) {
          zadusnice.forEach((z) => {
            if (z[0] === monthIndex)
              add(new Date(pageYear, z[0], z[1]), "Zadušnice");
          });
        }
      }

      return dynamic.sort((a, b) => a.day - b.day).map((d) => d.label);
    };
  }, [easterDay, postLookup, petrovPostStartDate, yearIndex]);

  return (
    <CalendarContext.Provider
      value={{
        yearIndex,
        easterDay,
        holidays,
        postLookup,
        setPostDays,
        todayHoliday,
        getDynamicHolidays,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
};
