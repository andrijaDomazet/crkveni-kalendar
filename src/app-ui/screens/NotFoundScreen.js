"use client";
import Link from "next/link";
import { useScriptContext } from "../../shared/ScriptProvider";

// Stranica ne postoji (pogresan ili star link): ostaje u izgledu aplikacije.
export default function NotFoundScreen() {
  const { cyr } = useScriptContext();

  return (
    <div className="app-screen">
      <article className="app-card app-placeholder app-notfound">
        <h2>{cyr("Stranica nije pronađena")}</h2>
        <p>{cyr("Sadržaj koji tražite ne postoji ili je premešten.")}</p>
        <Link href="/app/" className="app-share">
          {cyr("Nazad na početnu")}
        </Link>
      </article>
    </div>
  );
}
