"use client";
import ZadusniceCard from "../../today/ZadusniceCard";

// Spisak zadusnica u clanku "Zadušnice": ista kartica kao na naslovnoj
// (sledece zadusnice sa odbrojavanjem, ispod ostale), bez linka "Više".
export default function ZadusniceList() {
  return <ZadusniceCard showMore={false} />;
}
