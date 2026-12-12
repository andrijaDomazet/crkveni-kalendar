import { manualDateEaster } from "../../components/Calendar/calendar-data/calendar-data";
import { addDays } from "./dates";

// Praznici koji zavise od Vaskrsa (pomeraj u danima).
export const MOVABLE = [
  [-8, "Lazareva subota (Vrbica)"],
  [-7, "Cveti"],
  [-2, "Veliki petak"],
  [0, "Vaskrs (Uskrs)"],
  [39, "Spasovdan (Vaznesenje Gospodnje)"],
  [49, "Trojice (Duhovi)"],
];

// Vaskrs date godine; null ako godina nije u podacima.
export function easterOf(year) {
  const value = manualDateEaster[year - 2020];
  if (!value) return null;
  const [month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Datum pokretnog praznika u datoj godini; null ako se Vaskrs ne zna.
export function movableDate(year, offset) {
  const easter = easterOf(year);
  return easter ? addDays(easter, offset) : null;
}
