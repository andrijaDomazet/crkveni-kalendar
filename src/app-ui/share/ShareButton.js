"use client";
import { useScriptContext } from "../../shared/ScriptProvider";
import { CheckIcon, ShareIcon } from "../icons/AppIcons";
import { useShare } from "../../shared/share/useShare";

// Dugme "Podelite". getPayload se poziva tek na klik i vraca { title, text, url }.
export default function ShareButton({ getPayload, className = "" }) {
  const { cyr } = useScriptContext();
  const { share, copied } = useShare();

  return (
    <button
      type="button"
      className={`app-share ${className}`.trim()}
      onClick={() => share(getPayload())}
    >
      {copied ? <CheckIcon /> : <ShareIcon />}
      <span aria-live="polite">{cyr(copied ? "Kopirano" : "Podelite")}</span>
    </button>
  );
}
