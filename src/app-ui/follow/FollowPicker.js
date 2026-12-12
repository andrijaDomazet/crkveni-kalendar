"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useScriptContext } from "../../shared/ScriptProvider";
import { StarIcon } from "../icons/AppIcons";
import { useFollowing } from "./useFollowing";

// Panel sa dna: koji od praznika tog dana zelite da pratite.
export default function FollowPicker({ choices, onClose }) {
  const { cyr } = useScriptContext();
  const { isFollowing, toggle } = useFollowing();
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const opener = document.activeElement;
    panel.current.focus();
    const onKey = (event) => event.key === "Escape" && close.current();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, []);

  return createPortal(
    <div className="app-sheet" onClick={onClose}>
      <div
        ref={panel}
        className="app-sheet__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-follow-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="app-follow-title">{cyr("Šta želite da pratite?")}</h3>
        <ul className="app-sheet__list">
          {choices.map(({ item, label }) => {
            const on = isFollowing(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`app-choice${on ? " is-on" : ""}`}
                  aria-pressed={on}
                  onClick={() => toggle(item)}
                >
                  <StarIcon className={`app-icon app-star${on ? " is-on" : ""}`} />
                  <span>{cyr(label)}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" className="app-share app-sheet__done" onClick={onClose}>
          {cyr("Gotovo")}
        </button>
      </div>
    </div>,
    document.body,
  );
}
