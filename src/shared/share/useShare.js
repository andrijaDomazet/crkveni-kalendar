"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const COPIED_MS = 2200;

// Deljenje linka, zajednicko za sajt i aplikaciju.
// share: otvara meni telefona za deljenje (Viber, WhatsApp...); ako ga nema, kopira tekst i link.
// copy: samo kopira link. copied je true kratko posle kopiranja.
export function useShare() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      // bez dozvole za kopiranje nema sta da se uradi
    }
  }, []);

  const share = useCallback(
    async ({ title, text, url }) => {
      if (typeof navigator !== "undefined" && navigator.share) {
        try {
          await navigator.share({ title, text, url });
          return;
        } catch (error) {
          if (error?.name === "AbortError") return; // korisnik je odustao
        }
      }
      await copy(`${text}\n${url}`);
    },
    [copy],
  );

  return { share, copy, copied };
}
