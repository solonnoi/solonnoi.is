import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useContent, useLang, useT } from "@/i18n";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { navigation, site } = useContent();
  const { lang, setLang } = useLang();
  const t = useT();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[color:var(--page-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="/#top" className="group flex items-baseline gap-2" aria-label={t("Home", "Forside")}>
          <span className="font-mono-ui text-sm font-medium text-[var(--accent)]">
            ~/{site.domain}
          </span>
          <span className="hidden text-sm text-[var(--text-muted)] sm:inline">
            {site.shortName}
          </span>
        </a>

        <nav aria-label={t("Section navigation", "Sektioner")} className="hidden md:block">
          <ul className="flex items-center gap-5 text-sm text-[var(--text-secondary)]">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  className="rounded px-1 py-2 transition-colors duration-200 hover:text-[var(--accent)]"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "da" ? "en" : "da")}
            className="pressable font-mono-ui inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface-strong)] px-3 text-xs font-medium text-[var(--text-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-strong)]"
            aria-label={lang === "da" ? "Switch to English" : "Skift til dansk"}
            lang={lang === "da" ? "en" : "da"}
          >
            {lang === "da" ? "EN" : "DA"}
          </button>
          <ThemeToggle />
          <a
            href={site.cvPath}
            download
            className="pressable inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-4 text-sm font-medium text-[var(--text-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--text-muted)]"
          >
            <Download size={15} aria-hidden="true" />
            CV
          </a>
          <button
            type="button"
            className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("Close menu", "Luk menu") : t("Open menu", "Åbn menu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t("Mobile navigation", "Mobilmenu")} className="border-t border-[var(--border-color)] md:hidden">
          <ul className="mx-auto max-w-6xl space-y-1 px-4 py-3 sm:px-6">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base text-[var(--text-secondary)] hover:bg-[var(--surface-strong)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
