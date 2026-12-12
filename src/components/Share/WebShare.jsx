"use client";
import { useScriptContext } from "../../shared/ScriptProvider";
import { useShare } from "../../shared/share/useShare";
import "./WebShare.scss";

// "Podelite" na sajtu. Na telefonu jedno dugme (meni telefona za deljenje),
// na racunaru red ikonica: Facebook, WhatsApp, Viber i kopiranje linka.
// Koja verzija se vidi odlucuje CSS (vrsta pokazivaca), pa nema treptanja pri ucitavanju.
// payload: { title, text, url } iz shared/share/payloads.
export default function WebShare({ payload, className = "" }) {
  const { cyr } = useScriptContext();
  const { share, copy, copied } = useShare();
  const message = encodeURIComponent(`${payload.text} ${payload.url}`);
  const url = encodeURIComponent(payload.url);

  const targets = [
    {
      label: "Facebook",
      icon: "fa-brands fa-facebook-f",
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    },
    { label: "WhatsApp", icon: "fa-brands fa-whatsapp", href: `https://wa.me/?text=${message}` },
    { label: "Viber", icon: "fa-brands fa-viber", href: `viber://forward?text=${message}` },
  ];

  return (
    <div className={`web-share ${className}`.trim()}>
      <button type="button" className="web-share__native" onClick={() => share(payload)}>
        <i className={copied ? "fa-solid fa-check" : "fa-solid fa-share-nodes"} aria-hidden="true" />
        <span aria-live="polite">{cyr(copied ? "Kopirano" : "Podelite")}</span>
      </button>

      <div className="web-share__icons">
        <span className="web-share__label">{cyr("Podelite:")}</span>
        {targets.map((target) => (
          <a
            key={target.label}
            href={target.href}
            target="_blank"
            rel="noopener noreferrer"
            className="web-share__icon"
            aria-label={cyr(`Podelite preko: ${target.label}`)}
            title={target.label}
          >
            <i className={target.icon} aria-hidden="true" />
          </a>
        ))}
        <button
          type="button"
          className="web-share__icon"
          onClick={() => copy(payload.url)}
          aria-label={cyr("Kopirajte link")}
          title={cyr("Kopirajte link")}
        >
          <i className={copied ? "fa-solid fa-check" : "fa-solid fa-link"} aria-hidden="true" />
        </button>
        {copied && (
          <span className="web-share__copied" aria-live="polite">
            {cyr("Link je kopiran")}
          </span>
        )}
      </div>
    </div>
  );
}
