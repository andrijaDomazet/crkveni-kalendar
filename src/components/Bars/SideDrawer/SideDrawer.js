"use client";
import { useEffect, useRef } from "react";
import "./SideDrawer.scss";
import NavLink from "../../../UI/NavLink/NavLink";
import { WEEKDAYS } from "../../../app-ui/lib/dates";
import { useRouteContext } from "../../../shared/RouteProvider";
import { useScriptContext } from "../../../shared/ScriptProvider";
import { track } from "../../../shared/track";
import { monthHref, monthName, toDate } from "./drawerData";
import DrawerUpcoming from "./DrawerUpcoming";
import DrawerCalendar from "./DrawerCalendar";
import DrawerTiles from "./DrawerTiles";
import useDrawerDialog from "./useDrawerDialog";

export default function SideDrawer({ open, onClose, data }) {
  const { cyr } = useScriptContext();
  const { currentDate } = useRouteContext();
  // Dok se ne ucita na klijentu koristi se datum sa servera.
  const today = currentDate ?? toDate(data.serverDate);
  const panelRef = useRef(null);
  useDrawerDialog(open, onClose, panelRef);

  // Svaki link zatvara meni i belezi iz kog dela menija je kliknut.
  const handleClick = (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    track("menu_click", {
      menu_section: link.closest("[data-section]")?.dataset.section,
      link_url: link.getAttribute("href"),
    });
    onClose();
  };

  return (
    <>
      <div
        className={`drawer__backdrop${open ? " open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        id="side-drawer"
        ref={panelRef}
        tabIndex={-1}
        className={`side-drawer${open ? " open" : ""}`}
        aria-label={cyr("Glavni meni")}
        onClick={handleClick}
      >
        <div className="drawer__top" data-section="vrh">
          <NavLink to="/" className="drawer__home">
            {cyr("Crkveni kalendar")}
          </NavLink>
          <button
            type="button"
            className="drawer__close"
            onClick={onClose}
            aria-label={cyr("Zatvori meni")}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div data-section="ovaj-mesec">
          <NavLink to={monthHref(today.getFullYear(), today.getMonth())} className="drawer__now">
            <span>
              <b>{cyr(`${monthName(today.getMonth())} ${today.getFullYear()}`)}</b>
              {cyr(`danas ${WEEKDAYS[today.getDay()].toLowerCase()}, ${today.getDate()}.`)}
            </span>
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </NavLink>
        </div>

        <DrawerUpcoming feasts={data.feasts} today={today} />
        <DrawerCalendar calendarYears={data.calendarYears} today={today} />
        <DrawerTiles />
      </nav>
    </>
  );
}
