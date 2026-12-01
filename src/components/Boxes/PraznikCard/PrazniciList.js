"use client";
import { useMemo } from "react";
import PraznikCard from "./PraznikCard.js";

function daysUntilNextOccurrence(holidayDate, today) {
  const [month, day] = holidayDate;
  const todayMidnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  let next = new Date(todayMidnight.getFullYear(), month, day);
  if (next < todayMidnight) {
    next = new Date(todayMidnight.getFullYear() + 1, month, day);
  }
  return next - todayMidnight;
}

export default function PrazniciList({ items }) {
  const sorted = useMemo(() => {
    const today = new Date();
    return [...items].sort((a, b) => {
      if (!a.holidayDate) return 1;
      if (!b.holidayDate) return -1;
      return (
        daysUntilNextOccurrence(a.holidayDate, today) -
        daysUntilNextOccurrence(b.holidayDate, today)
      );
    });
  }, [items]);

  return (
    <div className="praznikBoxes">
      {sorted.map((item, index) => (
        <PraznikCard key={index} data={item} />
      ))}
    </div>
  );
}
