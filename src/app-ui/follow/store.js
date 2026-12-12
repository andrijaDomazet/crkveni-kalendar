import { upgradeItem } from "./items";

// Cuvanje pracenih praznika u localStorage (samo na ovom telefonu).
// Ako je storage nedostupan, lista zivi u memoriji dok se aplikacija ne zatvori.
const KEY = "ck-following";
const CHANGE_EVENT = "ck-following-change";

let memoryRaw = null;

export const EMPTY = "[]";

export function getRaw() {
  try {
    return localStorage.getItem(KEY) ?? memoryRaw ?? EMPTY;
  } catch {
    return memoryRaw ?? EMPTY;
  }
}

// Zaboravlja ono sto nije lepo oblikovano (stari ili pokvaren zapis).
export function parseItems(raw) {
  try {
    const list = JSON.parse(raw);
    return Array.isArray(list)
      ? list.filter((item) => item && typeof item.id === "string" && typeof item.title === "string")
      : [];
  } catch {
    return [];
  }
}

export function subscribe(callback) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback); // druga kartica ili prozor
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

// Sacuvana lista, sa starim zapisima prevedenim na praznik po imenu.
export function readItems(raw) {
  const items = parseItems(raw).map(upgradeItem);
  return items.filter((item, index) => items.findIndex((other) => other.id === item.id) === index);
}

// Dodaje stavku ili je uklanja ako je vec prati.
export function toggleItem(item) {
  const list = readItems(getRaw());
  const next = list.some((entry) => entry.id === item.id)
    ? list.filter((entry) => entry.id !== item.id)
    : [...list, item];
  const raw = JSON.stringify(next);
  memoryRaw = raw;
  try {
    localStorage.setItem(KEY, raw);
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
