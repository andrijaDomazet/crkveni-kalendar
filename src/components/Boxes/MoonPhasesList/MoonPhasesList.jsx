// MoonPhasesList.jsx
import { moonPhases } from "../../../moonPhases.js";
import "./MoonPhasesList.scss";

const typeLabels = {
  pun: "Pun mesec",
  mlad: "Mlad mesec",
  prva: "Prva četvrt",
  poslednja: "Poslednja četvrt",
};

const monthNames = [
  "Januar",
  "Februar",
  "Mart",
  "April",
  "Maj",
  "Jun",
  "Jul",
  "Avgust",
  "Septembar",
  "Oktobar",
  "Novembar",
  "Decembar",
];

function formatPhase(isoString) {
  const d = new Date(isoString);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Belgrade",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);

  const get = (type) => parts.find((p) => p.type === type)?.value;
  const day = get("day");
  const month = Number(get("month"));
  const year = get("year");
  const hour = get("hour");
  const minute = get("minute");

  return {
    year,
    monthIndex: month - 1,
    label: `${day}. ${monthNames[month - 1].toLowerCase()} ${year}. ${hour}:${minute}`,
  };
}

// Grupise po godini i mesecu, redom kako su faze u nizu (vec su hronoloske).
export default function MoonPhasesList() {
  const groups = [];
  moonPhases.forEach((phase) => {
    const { year, monthIndex, label } = formatPhase(phase.date);
    const key = `${year}-${monthIndex}`;
    let group = groups.find((g) => g.key === key);
    if (!group) {
      group = { key, year, monthIndex, items: [] };
      groups.push(group);
    }
    group.items.push({ type: phase.type, label });
  });

  return (
    <div className="moon-phases-list">
      {groups.map((group) => (
        <div key={group.key} className="moon-phases-month">
          <h3>
            {monthNames[group.monthIndex]} {group.year}.
          </h3>
          <ul>
            {group.items.map((item, i) => (
              <li key={i}>
                {typeLabels[item.type]} - {item.label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
