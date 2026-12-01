import { monthSerb } from "../../../components/Calendar/calendar-data/calendar-data";
import { getPraznici, slugOf } from "../../lib/content";
import { dayWord, daysBetween } from "../../lib/dates";

const nextOccurrence = (today, month, day) => {
  const thisYear = new Date(today.getFullYear(), month, day);
  return daysBetween(today, thisYear) >= 0
    ? thisYear
    : new Date(today.getFullYear() + 1, month, day);
};

const countText = (days) => {
  if (days === 0) return "Danas";
  if (days === 1) return "Sutra";
  return `Za ${days} ${dayWord(days)}`;
};

// Price o praznicima, redom kako dolaze od zadatog dana.
export function getUpcomingPraznici(today) {
  return getPraznici()
    .map((praznik) => {
      const [month, day] = praznik.holidayDate ?? [0, 1];
      const days = daysBetween(today, nextOccurrence(today, month, day));
      return {
        days,
        href: `/app/praznici/${slugOf(praznik.title)}/`,
        title: praznik.title,
        lead: praznik.lead,
        image: praznik.pics?.[0],
        day,
        month,
        date: `${day}. ${monthSerb[month]}`,
        when: countText(days),
      };
    })
    .sort((a, b) => a.days - b.days);
}
