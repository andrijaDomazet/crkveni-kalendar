"use client";
import { useMemo, useSyncExternalStore } from "react";
import { EMPTY, getRaw, parseItems, subscribe, toggleItem } from "./store";

// Spisak pracenih praznika; svi ekrani se osvezavaju cim se nesto promeni.
export function useFollowing() {
  const raw = useSyncExternalStore(subscribe, getRaw, () => EMPTY);
  const items = useMemo(() => parseItems(raw), [raw]);

  return {
    items,
    isFollowing: (id) => items.some((item) => item.id === id),
    toggle: toggleItem,
  };
}
