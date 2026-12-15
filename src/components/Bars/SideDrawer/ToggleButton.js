"use client";
import React from "react";
import { useScriptContext } from "../../../shared/ScriptProvider";
import "./ToggleButton.scss";

export default function ToggleButton({ open, clicked }) {
  const { cyr } = useScriptContext();
  return (
    <div className="toggle__button">
      <button
        type="button"
        className="toggle"
        onClick={clicked}
        aria-label={cyr("Otvori meni")}
        aria-expanded={open}
        aria-controls="side-drawer"
      >
        <div className="toggle-button-line" />
        <div className="toggle-button-line" />
        <div className="toggle-button-line" />
      </button>
    </div>
  );
}
