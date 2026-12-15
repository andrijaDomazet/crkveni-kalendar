import { useEffect } from "react";

// Ponasanje otvorenog menija: fokus, Escape, zakljucan skrol i zatvaranje na sirokom ekranu.
export default function useDrawerDialog(open, onClose, panelRef) {
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const desktop = window.matchMedia("(min-width: 768px)");
    const onKey = (event) => event.key === "Escape" && onClose();
    const onWide = () => desktop.matches && onClose();

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, onClose, panelRef]);
}
