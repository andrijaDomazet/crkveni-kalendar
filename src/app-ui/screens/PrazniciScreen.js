"use client";
import { useRouteContext } from "../../shared/RouteProvider";
import { useScriptContext } from "../../shared/ScriptProvider";
import { getUpcomingPraznici } from "./praznici/upcoming";
import PraznikHero from "./praznici/PraznikHero";
import PraznikRow from "./praznici/PraznikRow";

export default function PrazniciScreen() {
  const { currentDate } = useRouteContext();
  const { cyr } = useScriptContext();

  if (!currentDate) {
    return (
      <div className="app-screen" aria-busy="true">
        <div className="app-card app-skeleton app-skeleton--tall" />
        <div className="app-card app-skeleton" />
      </div>
    );
  }

  const [first, ...rest] = getUpcomingPraznici(currentDate);

  return (
    <div className="app-screen">
      {first && <PraznikHero item={first} />}
      {rest.length > 0 && <div className="app-story-label">{cyr("Sledeći")}</div>}
      {rest.map((item) => (
        <PraznikRow key={item.href} item={item} />
      ))}
    </div>
  );
}
