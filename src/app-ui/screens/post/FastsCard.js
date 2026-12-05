"use client";
import { useRouteContext } from "../../../shared/RouteProvider";
import { useScriptContext } from "../../../shared/ScriptProvider";
import { monthSerb } from "../../../components/Calendar/calendar-data/calendar-data";
import { daysBetween } from "../../lib/dates";
import { getUpcomingFasts } from "../../lib/fasting";
import CountDown from "../../today/CountDown";

// "15. mart – 1. maj", a u istom mesecu "14. – 27. avgust".
function formatRange(start, end) {
  const endText = `${end.getDate()}. ${monthSerb[end.getMonth()]}`;
  return start.getMonth() === end.getMonth()
    ? `${start.getDate()}. – ${endText}`
    : `${start.getDate()}. ${monthSerb[start.getMonth()]} – ${endText}`;
}

// Cetiri velika posta (bez srede i petka): istaknut je post koji traje ili sledeci,
// ispod ostali sa datumima. Isti izgled kao kartica Zadušnica.
export default function FastsCard() {
  const { currentDate } = useRouteContext();
  const { cyr } = useScriptContext();

  if (!currentDate) return null; // datum se zna tek posle hidratacije
  const [first, ...later] = getUpcomingFasts(currentDate);
  if (!first) return null;

  const days = first.active
    ? daysBetween(currentDate, first.end)
    : daysBetween(currentDate, first.start);

  return (
    <article className="app-card app-zad">
      <div className="app-week__head">
        <h3>{cyr("Veliki postovi")}</h3>
      </div>

      <div className="app-zad__next">
        <div className="app-zad__info">
          <strong>{cyr(first.name)}</strong>
          <small>{cyr(formatRange(first.start, first.end))}</small>
        </div>
        <CountDown
          prefix={first.active ? "još" : "za"}
          days={days}
          zeroText={first.active ? "Poslednji dan" : "Danas"}
        />
      </div>

      <ul className="app-zad__later">
        {later.map((fast) => (
          <li key={fast.start.getTime()}>
            <span>{cyr(fast.name)}</span>
            <span>{cyr(formatRange(fast.start, fast.end))}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
