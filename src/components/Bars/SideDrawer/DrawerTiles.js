"use client";
import NavLink from "../../../UI/NavLink/NavLink";
import { useScriptContext } from "../../../shared/ScriptProvider";
import { DRAWER_TILES } from "./drawerData";

export default function DrawerTiles() {
  const { cyr } = useScriptContext();

  return (
    <section className="drawer__section" data-section="istrazite">
      <div className="drawer__head">
        <h2>{cyr("Istražite")}</h2>
      </div>
      <ul className="drawer__tiles">
        {DRAWER_TILES.map((tile) => (
          <li key={tile.href}>
            <NavLink to={tile.href}>
              <i className={`fa-solid ${tile.icon}`} aria-hidden="true" />
              {cyr(tile.title)}
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
