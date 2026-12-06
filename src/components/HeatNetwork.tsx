import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * The Ceto story in about 12 seconds: heat flows through a district heating
 * network, one pipe's readings drift, the model flags it, and the pipe fails
 * in the field. A schematic, not live data.
 *
 * Plays only while on screen, can be paused or stepped, and under reduced
 * motion the flow stops moving while the steps still change.
 */

const PHASES = [
  {
    key: "monitor",
    label: "Monitor",
    ms: 3000,
    caption: "Sensor readings from across the network stream into the model.",
    tag: null,
  },
  {
    key: "drift",
    label: "Drift",
    ms: 2800,
    caption: "One pipe's readings start drifting away from its normal pattern.",
    tag: "anomaly score rising",
  },
  {
    key: "predict",
    label: "Predict",
    ms: 3200,
    caption: "The model flags that pipe as likely to fail, ahead of time.",
    tag: "failure predicted",
  },
  {
    key: "confirm",
    label: "Confirm",
    ms: 3800,
    caption: "The pipe failed in the field, the way the model said it would.",
    tag: "failure confirmed in the field",
  },
] as const;

/* Pipe geometry (viewBox 720 × 250). The last branch is the one that fails. */
const MAIN = "M76 125 H690";
const BRANCHES = [
  { d: "M170 125 V55 H250", end: [250, 55], sensor: [210, 55] },
  { d: "M170 125 V195 H250", end: [250, 195], sensor: [210, 195] },
  { d: "M340 125 V55 H420", end: [420, 55], sensor: [380, 55] },
  { d: "M340 125 V195 H420", end: [420, 195], sensor: [380, 195] },
  { d: "M510 125 V55 H590", end: [590, 55], sensor: [550, 55] },
] as const;
const FAULT = { d: "M510 125 V195 H590", end: [590, 195], sensor: [550, 195] } as const;
const FAULT_POINT = [566, 195] as const;

export default function HeatNetwork() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  // Only run the loop while the schematic is on screen.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const id = window.setTimeout(() => setPhase((p) => (p + 1) % PHASES.length), PHASES[phase].ms);
    return () => window.clearTimeout(id);
  }, [phase, playing, inView]);

  const current = PHASES[phase];
  const faultState = phase === 0 ? "ok" : phase === 3 ? "failed" : "warn";
  const running = playing && inView;

  return (
    <div className="heat-network" data-fault={faultState} data-running={running}>
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--page-bg)]"
      >
        <span className="font-mono-ui absolute left-3 top-2.5 text-[11px] text-[var(--text-muted)]">
          schematic
        </span>

        <svg
          viewBox="0 0 720 250"
          className="block h-auto w-full"
          role="img"
          aria-label={`District heating network schematic. ${current.caption}`}
        >
          {/* Plant */}
          <rect x="16" y="100" width="60" height="50" rx="6" className="hn-plant" />
          <text x="46" y="129" textAnchor="middle" className="hn-label">
            plant
          </text>

          {/* Pipes: base stroke, then the moving flow on top */}
          <path d={MAIN} className="hn-pipe" />
          {BRANCHES.map((b) => (
            <path key={b.d} d={b.d} className="hn-pipe" />
          ))}
          <path d={FAULT.d} className="hn-pipe hn-fault-pipe" />

          <path d={MAIN} className="hn-flow" />
          {BRANCHES.map((b) => (
            <path key={`f-${b.d}`} d={b.d} className="hn-flow" />
          ))}
          <path d={FAULT.d} className="hn-flow hn-fault-flow" />

          {/* Consumers at the end of each branch */}
          {[...BRANCHES, FAULT].map((b) => (
            <rect
              key={`e-${b.d}`}
              x={b.end[0]}
              y={b.end[1] - 9}
              width="18"
              height="18"
              rx="3"
              className="hn-building"
            />
          ))}
          <rect x="690" y="116" width="18" height="18" rx="3" className="hn-building" />

          {/* Sensors */}
          {BRANCHES.map((b) => (
            <circle key={`s-${b.d}`} cx={b.sensor[0]} cy={b.sensor[1]} r="4.5" className="hn-sensor" />
          ))}
          <circle cx={FAULT.sensor[0]} cy={FAULT.sensor[1]} r="14" className="hn-ring" />
          <circle cx={FAULT.sensor[0]} cy={FAULT.sensor[1]} r="4.5" className="hn-sensor hn-fault-sensor" />

          {/* The break */}
          <g className="hn-break" transform={`translate(${FAULT_POINT[0]} ${FAULT_POINT[1]})`}>
            <path d="M-6 -6 L6 6 M6 -6 L-6 6" />
          </g>
        </svg>

        {/* Status tag, pinned to the failing pipe */}
        <div
          className="pointer-events-none absolute hidden sm:block"
          style={{ left: `${(FAULT.sensor[0] / 720) * 100}%`, top: `${(FAULT.sensor[1] / 250) * 100}%` }}
        >
          <span
            key={current.key}
            className={`hn-tag font-mono-ui ${current.tag ? "is-shown" : ""}`}
            aria-hidden="true"
          >
            {current.tag ?? ""}
          </span>
        </div>
      </div>

      {/* Readout: steps you can jump to, and a pause control */}
      <div className="mt-4 flex items-start gap-3">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="pressable mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          aria-label={playing ? "Pause the schematic" : "Play the schematic"}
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
                    {p.label}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-2 min-h-12 text-sm leading-6 text-[var(--text-secondary)]">{current.caption}</p>
        </div>
      </div>
    </div>
  );
}
