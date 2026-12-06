import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { hero, site } from "@/data/content";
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

export default function Hero() {
  const time = useLocalTime();
  const word = useTicker(hero.ticker);

  return (
    <section className="border-b border-[var(--border-color)]">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.85fr)] md:py-24 lg:px-8">
        <div className="space-y-8">
          {/* System-status line */}
          <p style={enter(0, 0)} className="enter font-mono-ui tabular flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="status-dot" aria-hidden="true" />
              <span>systems nominal</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{site.location}</span>
            {time && (
              <>
                <span aria-hidden="true">·</span>
                <span>{time} local</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="text-[var(--amber)]">M.Sc. done Aug 2026 — open to roles</span>
          </p>

          <div className="space-y-5">
            <h1 style={enter(60, 16)} className="enter max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              I build practical software and{" "}
              <span className="text-[var(--accent)]">embedded systems</span> for the
              physical world.
            </h1>
            <p style={enter(180, 8)} className="enter max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              {hero.sub}
            </p>
            <p
              style={enter(260, 6)}
              className="enter font-mono-ui text-sm text-[var(--text-muted)]"
              aria-live="off"
            >
              <span aria-hidden="true">&gt; </span>currently:{" "}
              <span className="blink-cursor text-[var(--accent)]">{word}</span>
            </p>
          </div>

          <div style={enter(300, 6)} className="enter grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <a href="#projects" className="btn-primary col-span-2 justify-center">
              View projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={site.cvPath} download className="btn-secondary justify-center">
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <a href="#contact" className="btn-secondary justify-center">
              Contact
            </a>
          </div>
        </div>

        {/* Portrait framed like an object-detection result */}
        <div style={enter(140, 0)} className="enter mx-auto w-full max-w-xs md:mx-0 md:max-w-none">
          <figure className="detect-frame mt-4">
            <span className="corner tl" aria-hidden="true" />
            <span className="corner tr" aria-hidden="true" />
            <span className="corner bl" aria-hidden="true" />
            <span className="corner br" aria-hidden="true" />
            <span className="detect-label" aria-hidden="true">
              engineer · 0.99
            </span>
            <img
              src="/solon.jpg"
              alt="Portrait of Sólon Nói Sindrason"
              width={342}
              height={327}
              className="aspect-square w-full rounded-lg object-cover"
              loading="eager"
            />
            <figcaption className="font-mono-ui mt-3 flex justify-between text-[11px] text-[var(--text-muted)]">
              <span>solon.jpg</span>
              <span>1 object detected</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
