import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { useContent, useLang, useT } from "@/i18n";
import type { CSSProperties } from "react";

function useLocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Copenhagen",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/** Entrance timing: lead travels furthest, support less, decoration only fades. */
const enter = (delay: number, travel = 10): CSSProperties =>
  ({ "--d": `${delay}ms`, "--y": `${travel}px` }) as CSSProperties;

function useTicker(words: string[], interval = 2600) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return words[i];
}

/**
 * The opening: a scan line sweeps the portrait, the detection box snaps in
 * from wide, and the confidence counts up to 0.99. Plays once per load.
 * Reduced motion: shows the locked state immediately.
 */
const SCAN_MS = 900;
const LOCK_AT = 750;
const COUNT_MS = 650;

function DetectPortrait() {
  const t = useT();
  const [phase, setPhase] = useState<"scan" | "locked">("scan");
  const [conf, setConf] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("locked");
      setConf(0.99);
      return;
    }
    let raf = 0;
    const lock = window.setTimeout(() => {
      setPhase("locked");
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / COUNT_MS);
        // ease-out: fast at first, settles on the final value
        setConf(0.99 * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, 140 + LOCK_AT);
    return () => {
      window.clearTimeout(lock);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <figure className="detect-frame mt-4" data-phase={phase} style={{ "--scan-ms": `${SCAN_MS}ms` } as CSSProperties}>
      <span className="corner tl" aria-hidden="true" />
      <span className="corner tr" aria-hidden="true" />
      <span className="corner bl" aria-hidden="true" />
      <span className="corner br" aria-hidden="true" />
      <span className="detect-label tabular" aria-hidden="true">
        {t("engineer", "ingeniør")} · {conf.toFixed(2)}
      </span>
      <div className="relative overflow-hidden rounded-lg">
        <img
          src="/solon.jpg"
          alt={t("Portrait of Sólon Nói Sindrason", "Portræt af Sólon Nói Sindrason")}
          width={342}
          height={327}
          className="aspect-square w-full object-cover"
          loading="eager"
        />
        <span className="detect-scan" aria-hidden="true" />
      </div>
      <figcaption className="font-mono-ui mt-3 flex justify-between text-[11px] text-[var(--text-muted)]">
        <span>solon.jpg</span>
        <span className="tabular">{phase === "scan" ? t("scanning…", "scanner…") : t("1 object detected", "1 objekt fundet")}</span>
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const { hero, site } = useContent();
  const { lang } = useLang();
  const t = useT();
  const time = useLocalTime();
  const word = useTicker(hero.ticker);

  return (
    <section className="border-b border-[var(--border-color)]">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.85fr)] md:py-24 lg:px-8">
        <div className="space-y-8">
          {/* Location / availability line */}
          <p style={enter(0, 0)} className="enter font-mono-ui tabular flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
            <span>{t(site.location, "København, Danmark")}</span>
            {time && (
              <>
                <span aria-hidden="true">·</span>
                <span>{time} {t("local", "lokal tid")}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{t("Automation Engineer at EFLA", "Automationsingeniør hos EFLA")}</span>
          </p>

          <div className="space-y-5">
            <h1 style={enter(60, 16)} className="enter max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {lang === "da" ? (
                <>
                  Jeg bygger praktisk software og{" "}
                  <span className="text-[var(--accent)]">embedded systemer</span> til den
                  fysiske verden.
                </>
              ) : (
                <>
                  I build practical software and{" "}
                  <span className="text-[var(--accent)]">embedded systems</span> for the
                  physical world.
                </>
              )}
            </h1>
            <p style={enter(180, 8)} className="enter max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              {hero.sub}
            </p>
            <p
              style={enter(260, 6)}
              className="enter font-mono-ui text-sm text-[var(--text-muted)]"
              aria-live="off"
            >
              <span aria-hidden="true">&gt; </span>{t("currently", "lige nu")}:{" "}
              <span className="blink-cursor text-[var(--accent)]">{word}</span>
            </p>
          </div>

          <div style={enter(300, 6)} className="enter grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <a href="#projects" className="btn-primary col-span-2 justify-center">
              {t("View projects", "Se projekter")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={site.cvPath} download className="btn-secondary justify-center">
              <Download size={16} aria-hidden="true" />
              {t("Download CV", "Download CV")}
            </a>
            <a href="#contact" className="btn-secondary justify-center">
              {t("Contact", "Kontakt")}
            </a>
          </div>
        </div>

        {/* Portrait framed like an object-detection result */}
        <div style={enter(140, 0)} className="enter mx-auto w-full max-w-xs md:mx-0 md:max-w-none">
          <DetectPortrait />
        </div>
      </div>
    </section>
  );
}
