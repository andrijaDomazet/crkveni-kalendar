"use client";
import { useCallback, useState } from "react";
// import { NavLink } from "react-router-dom";
import "./Bars.scss";
import TopBar from "./TopBar/TopBar";
import ToggleButton from "./SideDrawer/ToggleButton";
import SideDrawer from "./SideDrawer/SideDrawer";
import NavBar from "./NavBar/NavBar.js";
import { track } from "../../shared/track";
// import Snow from "./Snow/Snow.js";

// drawer: podaci za meni sa strane, vidi SideDrawer/drawerFeasts.js.
export default function Bars({ drawer }) {
  const [sideDrawerOpen, setSideDrawerOpen] = useState(false);
  const closeDrawer = useCallback(() => setSideDrawerOpen(false), []);

  const openDrawer = () => {
    setSideDrawerOpen(true);
    track("menu_open");
  };

  return (
    <div className="bars">
      {/* <Snow count={30}/> */}
      {/* <NavLink to="/" className="bars__logo">
        <img src="/img/logo.png" alt="logo" />
      </NavLink> */}
      <div className="bars__links">
        <TopBar />
        <NavBar />
        <ToggleButton open={sideDrawerOpen} clicked={openDrawer} />
        {drawer && (
          <SideDrawer open={sideDrawerOpen} onClose={closeDrawer} data={drawer} />
        )}
      </div>
    </div>
  );
}
