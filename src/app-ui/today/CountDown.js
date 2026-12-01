"use client";
import { useScriptContext } from "../../shared/ScriptProvider";
import { dayWord } from "../lib/dates";

// "još / 39 / dana" ili "za / 99 / dana"; za nulu se prikazuje zeroText.
export default function CountDown({ prefix, days, zeroText = "Danas" }) {
  const { cyr } = useScriptContext();
  return (
    <div className="app-count">
      {days === 0 ? (
        <b>{cyr(zeroText)}</b>
      ) : (
        <>
          <small>{cyr(prefix)}</small>
          <b>{days}</b>
          <small>{cyr(dayWord(days))}</small>
        </>
      )}
    </div>
  );
}
