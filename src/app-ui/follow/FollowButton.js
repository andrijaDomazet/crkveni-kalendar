"use client";
import { useState } from "react";
import { useScriptContext } from "../../shared/ScriptProvider";
import { StarIcon } from "../icons/AppIcons";
import FollowPicker from "./FollowPicker";
import { useFollowing } from "./useFollowing";

// Dugme "Pratite" / "Praćeno" (isti pill kao "Podelite").
// choices: [{ item, label }] (vidi follow/items.js). Jedan praznik se prati odmah,
// a ako ih ima vise, otvara se izbor.
export default function FollowButton({ choices }) {
  const { cyr } = useScriptContext();
  const { isFollowing, toggle } = useFollowing();
  const [open, setOpen] = useState(false);
  const single = choices.length === 1;
  const on = choices.some(({ item }) => isFollowing(item.id));

  return (
    <>
      <button
        type="button"
        className={`app-share app-follow${on ? " is-on" : ""}`}
        aria-pressed={single ? on : undefined}
        aria-haspopup={single ? undefined : "dialog"}
        onClick={() => (single ? toggle(choices[0].item) : setOpen(true))}
      >
        <StarIcon className={`app-icon app-star${on ? " is-on" : ""}`} />
        <span>{cyr(on ? "Praćeno" : "Pratite")}</span>
      </button>
      {open && <FollowPicker choices={choices} onClose={() => setOpen(false)} />}
    </>
  );
}
