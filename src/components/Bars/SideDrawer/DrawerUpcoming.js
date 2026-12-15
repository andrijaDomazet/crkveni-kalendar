"use client";
import NavLink from "../../../UI/NavLink/NavLink";
import { MONTHS_SHORT } from "../../../app-ui/lib/dates";
import { useScriptContext } from "../../../shared/ScriptProvider";
import { upcomingFeasts } from "./drawerData";

export default function DrawerUpcoming({ feasts, today }) {
  const { cyr } = useScriptContext();

  return (
    <section className="drawer__section" data-section="uskoro">
      <div className="drawer__head">
        <h2>{cyr("Uskoro")}</h2>
        <NavLink to="/praznici/" exact>
          {cyr("Svi praznici")} ›
        </NavLink>
      </div>
      <ul className="drawer__feasts">
        {upcomingFeasts(feasts, today).map((feast) => (
          <li key={feast.href}>
            <NavLink to={feast.href}>
              <span className="drawer__date">
                <b>{feast.date.getDate()}</b>
                {cyr(MONTHS_SHORT[feast.date.getMonth()])}
              </span>
              <span>{cyr(feast.title)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
