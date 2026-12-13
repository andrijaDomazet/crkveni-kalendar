import { monthSerb } from "../../components/Calendar/calendar-data/calendar-data";

// Adresa kalendara na mesecu datog dana, sa oznacenim tim danom.
export const calendarHref = (date) =>
  `/app/kalendar/?g=${date.getFullYear()}&m=${monthSerb[date.getMonth()]}&d=${date.getDate()}`;
