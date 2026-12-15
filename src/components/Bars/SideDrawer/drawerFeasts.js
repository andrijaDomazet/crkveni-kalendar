// Samo za server: podaci za meni. Meniju ide kratak spisak praznika,
// da ceo all__news.json ne zavrsi u klijentskom paketu.
import { CALENDAR_YEARS, getPraznici, slugOf } from "../../../app-ui/lib/content";

const belgradeToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Belgrade" }).format(new Date());

export const getDrawerData = () => ({
  serverDate: belgradeToday(),
  calendarYears: CALENDAR_YEARS,
  feasts: getPraznici()
    .filter((item) => item.holidayDate)
    .map((item) => ({
      href: `/praznici/${slugOf(item.title)}/`,
      title: item.title,
      month: item.holidayDate[0],
      day: item.holidayDate[1],
    })),
});
