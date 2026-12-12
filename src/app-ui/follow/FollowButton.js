"use client";
import { useScriptContext } from "../../shared/ScriptProvider";
import { BellIcon, CheckIcon } from "../icons/AppIcons";
import { useFollowing } from "./useFollowing";

// Dugme "Prati" / "Pratiš" (isti pill kao "Podeli"). item: vidi follow/items.js.
export default function FollowButton({ item }) {
  const { cyr } = useScriptContext();
  const { isFollowing, toggle } = useFollowing();
  const on = isFollowing(item.id);

  return (
    <button
      type="button"
      className={`app-share app-follow${on ? " is-on" : ""}`}
      aria-pressed={on}
      onClick={() => toggle(item)}
    >
      {on ? <CheckIcon /> : <BellIcon />}
      <span>{cyr(on ? "Pratiš" : "Prati")}</span>
    </button>
  );
}
