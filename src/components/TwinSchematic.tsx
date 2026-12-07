import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLang } from "@/i18n";

/**
 * The digital twin idea in about 12 seconds: sensors in a building report,
 * the readings are collected, each stream is mapped onto its room in the 3D
 * model, and the model shows the building's live state. A schematic, not a
 * real building or real data.
 *
 * Same controls and motion rules as HeatNetwork: plays only on screen, can be
 * paused or stepped, and under reduced motion nothing moves continuously.
 */

const PHASES = [
  { key: "sense", label: "Sense", ms: 2800, caption: "Sensors and controllers across the building produce live readings.", da: { label: "Mål", caption: "Sensorer og controllere i hele bygningen leverer live målinger." } },
  { key: "collect", label: "Collect", ms: 2800, caption: "Readings leave the building management system as ID, value, and timestamp.", da: { label: "Hent", caption: "Målingerne forlader CTS-anlægget som ID, værdi og tidsstempel." } },
  { key: "map", label: "Map", ms: 3200, caption: "Each data stream is tied to the right asset and room in the 3D model.", da: { label: "Kobl", caption: "Hver datastrøm knyttes til det rigtige udstyr og rum i 3D-modellen." } },
  { key: "operate", label: "Operate", ms: 3800, caption: "Every room shows its live state and history in 3D. Control stays in the building management system.", da: { label: "Drift", caption: "Hvert rum viser sin live tilstand og historik i 3D. Styringen bliver i CTS-anlægget." } },
] as const;

type Pt = readonly [number, number];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const pts = (...p: Pt[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const FLOORS = 3;
const ROOMS = 3;

/* Left: the building in section (viewBox 720 × 250). Floor 0 is the ground floor. */
const SEC = { x: 28, w: 186, bottom: 214, floorH: 58 };
const secRoom = (f: number, r: number) => {
  const w = SEC.w / ROOMS;
  return { x: SEC.x + r * w, y: SEC.bottom - (f + 1) * SEC.floorH, w, h: SEC.floorH };
};
const secSensor = (f: number, r: number): Pt => {
  const room = secRoom(f, r);
  return [room.x + room.w / 2, room.y + room.h - 14];
};

/* Right: the same building as stacked isometric slabs. */
const slab = (f: number) => {
  const y = 190 - f * 58;
  const A: Pt = [470, y];
  const B: Pt = [590, y - 24];
  const C: Pt = [690, y];
  const D: Pt = [570, y + 24];
  return { A, B, C, D };
};
const isoRoom = (f: number, r: number) => {
  const { A, B, C, D } = slab(f);
  const t0 = r / ROOMS;
  const t1 = (r + 1) / ROOMS;
  return [lerp(A, B, t0), lerp(A, B, t1), lerp(D, C, t1), lerp(D, C, t0)] as const;
};
const centre = (q: readonly Pt[]): Pt => [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length];

/* Live state per room in the last phase: 0 calm, 1 normal, 2 needs attention. */
const HEAT = [
  [1, 0, 1],
  [0, 1, 2],
  [1, 1, 0],
];
/* The one stream the "Map" step follows. */
const MAPPED = { f: 1, r: 2 } as const;

const WIRE = "M214 130 H300 M380 130 H462";

export default function TwinSchematic() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const id = window.setTimeout(() => setPhase((p) => (p + 1) % PHASES.length), PHASES[phase].ms);
    return () => window.clearTimeout(id);
  }, [phase, playing, inView]);

  const { lang } = useLang();
  const da = lang === "da";
  const tx = (p: (typeof PHASES)[number]) => (da ? p.da : p);
  const current = PHASES[phase];
  const cur = tx(current);
  const running = playing && inView;
  const mappedFrom = secSensor(MAPPED.f, MAPPED.r);
  const mappedTo = centre(isoRoom(MAPPED.f, MAPPED.r));

  return (
    <div className="twin" data-phase={current.key} data-running={running}>
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--page-bg)]"
      >
        <span className="font-mono-ui absolute left-3 top-2.5 text-[11px] text-[var(--text-muted)]">{da ? "skitse" : "schematic"}</span>

        <svg
          viewBox="0 0 720 250"
          className="block h-auto w-full"
          role="img"
          aria-label={`${da ? "Skitse af en digital tvilling: en bygnings sensorer, der fodrer en 3D-model." : "Digital twin schematic: a building's sensors feeding a 3D model."} ${cur.caption}`}
        >
          {/* Building in section, with a sensor in every room */}
          <text x={SEC.x + SEC.w / 2} y="240" textAnchor="middle" className="hn-label tw-cap">{da ? "bygning" : "building"}</text>
          {Array.from({ length: FLOORS }, (_, f) =>
            Array.from({ length: ROOMS }, (_, r) => {
              const room = secRoom(f, r);
              return <rect key={`r${f}${r}`} x={room.x} y={room.y} width={room.w} height={room.h} className="tw-room" />;
            })
          )}
          <path d={`M${SEC.x - 8} ${SEC.bottom} H${SEC.x + SEC.w + 8}`} className="tw-ground" />
          {Array.from({ length: FLOORS }, (_, f) =>
            Array.from({ length: ROOMS }, (_, r) => {
              const [cx, cy] = secSensor(f, r);
              const mapped = f === MAPPED.f && r === MAPPED.r;
              return (
                <circle
                  key={`s${f}${r}`}
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  className={`tw-sensor ${mapped ? "is-mapped" : ""}`}
                  style={{ animationDelay: `${(f * ROOMS + r) * 140}ms` }}
                />
              );
            })
          )}

          {/* Collection: readings leave the building and pass the collector */}
          <path d={WIRE} className="hn-pipe" />
          <path d={WIRE} className="hn-flow tw-flow" />
          <rect x="300" y="112" width="80" height="36" rx="6" className="tw-hub" />
          <text x="340" y="134" textAnchor="middle" className="hn-label">{da ? "CTS-data" : "BMS data"}</text>

          {/* The 3D model */}
          <text x="580" y="240" textAnchor="middle" className="hn-label tw-cap">{da ? "3D-model" : "3D model"}</text>
          {Array.from({ length: FLOORS }, (_, f) => {
            const { A, C, D } = slab(f);
            const drop = (p: Pt): Pt => [p[0], p[1] + 7];
            return (
              <g key={`f${f}`}>
                <polygon points={pts(A, D, C, drop(C), drop(D), drop(A))} className="tw-slab-side" />
                {Array.from({ length: ROOMS }, (_, r) => {
                  const mapped = f === MAPPED.f && r === MAPPED.r;
                  return (
                    <polygon
                      key={`q${f}${r}`}
                      points={pts(...isoRoom(f, r))}
                      className={`tw-iso h${HEAT[f][r]} ${mapped ? "is-mapped" : ""}`}
                      style={{ transitionDelay: `${(f * ROOMS + r) * 60}ms` }}
                    />
                  );
                })}
              </g>
            );
          })}

          {/* The mapping link for one stream */}
          <path
            d={`M${mappedFrom[0]} ${mappedFrom[1]} C ${mappedFrom[0] + 160} ${mappedFrom[1] - 120}, ${mappedTo[0] - 160} ${mappedTo[1] - 120}, ${mappedTo[0]} ${mappedTo[1]}`}
            className="tw-link"
            pathLength={1}
          />
        </svg>

        <span className="tw-live font-mono-ui" aria-hidden="true">
          <span className="tw-live-dot" /> live
        </span>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="pressable mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          aria-label={playing ? (da ? "Sæt skitsen på pause" : "Pause the schematic") : da ? "Afspil skitsen" : "Play the schematic"}
        >
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        </button>
        <div className="min-w-0 flex-1">
          <ol className="grid grid-cols-4 gap-2">
            {PHASES.map((p, i) => (
              <li key={p.key}>
                <button
                  type="button"
                  onClick={() => {
                    setPhase(i);
                    setPlaying(false);
                  }}
                  aria-current={i === phase ? "step" : undefined}
                  className="group w-full py-1.5 text-left"
                >
                  <span className="relative block h-0.5 overflow-hidden rounded-full bg-[var(--border-color)]">
                    {i < phase && <span className="absolute inset-0 bg-[var(--text-muted)]" />}
                    {i === phase && (
                      <span
                        key={`${phase}-${running}`}
                        className={`hn-progress absolute inset-0 ${running ? "is-running" : ""}`}
                        style={{ animationDuration: `${p.ms}ms` }}
                      />
                    )}
                  </span>
                  <span
                    className={`font-mono-ui mt-2 block text-xs transition-colors duration-200 ${
                      i === phase
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]"
                    }`}
                  >
                    {tx(p).label}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-2 min-h-12 text-sm leading-6 text-[var(--text-secondary)]">{cur.caption}</p>
        </div>
      </div>
    </div>
  );
}
