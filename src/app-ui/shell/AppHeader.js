"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useScriptContext } from "../../shared/ScriptProvider";
import { ChevronLeftIcon, CrossIcon, SearchIcon } from "../icons/AppIcons";
import { APP_TABS } from "./BottomNav";

const SEARCH_PATH = "/app/pretraga/";

export default function AppHeader() {
  const { cyr } = useScriptContext();
  const pathname = usePathname();
  const router = useRouter();

  const headerRef = useRef(null);
  const isTabRoot = APP_TABS.some((tab) => tab.href === pathname);

  // Visina zaglavlja (zavisi od velicine slova) za sticky delove ispod njega.
  useEffect(() => {
    const header = headerRef.current;
    const publish = () =>
      document.documentElement.style.setProperty(
        "--app-header-h",
        `${header.offsetHeight}px`,
      );
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/app/");
  };

  return (
    <header ref={headerRef} className="app-header">
      {isTabRoot ? (
        <CrossIcon className="app-header__cross" />
      ) : (
        <button
          type="button"
          className="app-header__back"
          aria-label={cyr("Nazad")}
          onClick={goBack}
        >
          <ChevronLeftIcon />
        </button>
      )}
      <h1 className="app-header__title">{cyr("Crkveni kalendar")}</h1>
      {pathname !== SEARCH_PATH && (
        <Link
          href={SEARCH_PATH}
          className="app-header__search"
          aria-label={cyr("Pretraga")}
        >
          <SearchIcon />
        </Link>
      )}
    </header>
  );
}
