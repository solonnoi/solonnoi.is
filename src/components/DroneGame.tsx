import { useCallback, useEffect, useRef, useState } from "react";

/**
 * `sudo detect-drone` — a tiny object-detection mini-game.
 * A drone flies around; click/tap it (or aim with arrow keys + Enter/Space)
 * to "detect" it. Each hit draws a bounding box with a confidence score.
 * 5 detections completes the run. Esc exits.
 */

const TARGET_DETECTIONS = 5;
const HIT_RADIUS = 60;
const DRONE_SIZE = 56;

type DroneGameProps = {
  open: boolean;
  onClose: () => void;
};

type Box = { x: number; y: number; conf: string; id: number };

function DroneSvg() {
  return (
    <svg width={DRONE_SIZE} height={DRONE_SIZE} viewBox="0 0 56 56" aria-hidden="true">
      {/* arms */}
      <line x1="14" y1="14" x2="24" y2="24" stroke="#7da3ff" strokeWidth="3" />
      <line x1="42" y1="14" x2="32" y2="24" stroke="#7da3ff" strokeWidth="3" />
      <line x1="14" y1="42" x2="24" y2="32" stroke="#7da3ff" strokeWidth="3" />
      <line x1="42" y1="42" x2="32" y2="32" stroke="#7da3ff" strokeWidth="3" />
      {/* rotors */}
      <circle cx="14" cy="14" r="8" fill="none" stroke="#7da3ff" strokeWidth="2" opacity="0.85" />
      <circle cx="42" cy="14" r="8" fill="none" stroke="#7da3ff" strokeWidth="2" opacity="0.85" />
      <circle cx="14" cy="42" r="8" fill="none" stroke="#7da3ff" strokeWidth="2" opacity="0.85" />
      <circle cx="42" cy="42" r="8" fill="none" stroke="#7da3ff" strokeWidth="2" opacity="0.85" />
      {/* body */}
      <rect x="23" y="23" width="10" height="10" rx="3" fill="#7da3ff" />
      <circle cx="28" cy="28" r="2" fill="#0a0e15" />
    </svg>
  );
}

export default function DroneGame({ open, onClose }: DroneGameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const droneRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);

  // Mutable game state (kept out of React state for the rAF loop)
  const game = useRef({
    x: 0, y: 0, tx: 0, ty: 0, speed: 170, t: 0,
    cx: 0, cy: 0, paused: false,
  });

  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [lastConf, setLastConf] = useState<string | null>(null);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [done, setDone] = useState(false);
  const [announce, setAnnounce] = useState("");

  const reset = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    game.current = {
      x: w / 2, y: h / 3, tx: Math.random() * w, ty: Math.random() * h,
      speed: 170, t: 0, cx: w / 2, cy: h / 2, paused: false,
    };
    setScore(0);
    setMisses(0);
    setLastConf(null);
    setBoxes([]);
    setDone(false);
  }, []);

  useEffect(() => {
    if (open) {
      reset();
      containerRef.current?.focus();
    }
  }, [open, reset]);

  // Animation loop
  useEffect(() => {
    if (!open || done) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const g = game.current;
      const margin = 70;
      const w = window.innerWidth;
      const h = window.innerHeight;

      if (!g.paused) {
        const dx = g.tx - g.x;
        const dy = g.ty - g.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 24) {
          g.tx = margin + Math.random() * (w - margin * 2);
          g.ty = margin + Math.random() * (h - margin * 2);
        } else {
          const v = g.speed * (reduced ? 0.55 : 1);
          g.x += (dx / dist) * v * dt;
          g.y += (dy / dist) * v * dt;
        }
        g.t += dt;
      }

      if (droneRef.current) {
        const bob = Math.sin(g.t * 5) * 4;
        droneRef.current.style.transform = `translate(${g.x - DRONE_SIZE / 2}px, ${g.y - DRONE_SIZE / 2 + bob}px)`;
      }
      if (crosshairRef.current) {
        crosshairRef.current.style.transform = `translate(${g.cx - 18}px, ${g.cy - 18}px)`;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [open, done]);

  const fire = useCallback(
    (px: number, py: number) => {
      if (done) return;
      const g = game.current;
      const d = Math.hypot(g.x - px, g.y - py);

      if (d <= HIT_RADIUS) {
        const conf = Math.min(0.99, 0.72 + 0.27 * (1 - d / HIT_RADIUS)).toFixed(2);
        const id = Date.now();
        setBoxes((b) => [...b, { x: g.x, y: g.y, conf, id }]);
        setLastConf(conf);
        setAnnounce(`Drone detected, confidence ${conf}`);
        g.paused = true;
        window.setTimeout(() => {
          setBoxes((b) => b.filter((box) => box.id !== id));
          g.paused = false;
          // relocate + speed up
          g.x = 70 + Math.random() * (window.innerWidth - 140);
          g.y = 70 + Math.random() * (window.innerHeight - 140);
          g.speed = Math.min(g.speed + 55, 480);
        }, 650);

        setScore((s) => {
          const next = s + 1;
          if (next >= TARGET_DETECTIONS) {
            window.setTimeout(() => setDone(true), 700);
          }
          return next;
        });
      } else {
        setMisses((m) => m + 1);
        setAnnounce("No object detected");
      }
    },
    [done],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    game.current.cx = e.clientX;
    game.current.cy = e.clientY;
    fire(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    game.current.cx = e.clientX;
    game.current.cy = e.clientY;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const g = game.current;
    const stepPx = e.shiftKey ? 60 : 28;
    switch (e.key) {
      case "Escape":
        onClose();
        break;
      case "ArrowUp":
        e.preventDefault();
        g.cy = Math.max(0, g.cy - stepPx);
        break;
      case "ArrowDown":
        e.preventDefault();
        g.cy = Math.min(window.innerHeight, g.cy + stepPx);
        break;
      case "ArrowLeft":
        e.preventDefault();
        g.cx = Math.max(0, g.cx - stepPx);
        break;
      case "ArrowRight":
        e.preventDefault();
        g.cx = Math.min(window.innerWidth, g.cx + stepPx);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        fire(g.cx, g.cy);
        break;
    }
  };

  if (!open) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Drone detection mini-game. Move the crosshair with arrow keys or your mouse, press Enter or click to detect the drone. Escape exits."
      tabIndex={-1}
      className="fixed inset-0 z-[60] cursor-crosshair touch-none select-none overflow-hidden bg-[#0a0e15] text-[#d6deeb] outline-none"
      style={{ fontFamily: '"IBM Plex Mono", ui-monospace, monospace' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onKeyDown={onKeyDown}
    >
      {/* Scanline grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#7da3ff 1px, transparent 1px), linear-gradient(90deg, #7da3ff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* HUD */}
      <div className="pointer-events-none absolute left-4 top-4 space-y-1 text-xs sm:text-sm">
        <p className="text-[#7da3ff]">DETECT-DRONE v1.0 — live feed</p>
        <p>
          detections: {score}/{TARGET_DETECTIONS} · misses: {misses}
          {lastConf && ` · last conf: ${lastConf}`}
        </p>
        <p className="opacity-60">click / tap the drone · or arrows + enter · esc to exit</p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute right-4 top-4 z-10 rounded border border-[#7da3ff]/40 px-3 py-1.5 text-xs text-[#7da3ff] transition-colors hover:bg-[#7da3ff]/10"
      >
        [ESC] exit
      </button>

      {/* aria-live announcements for screen readers */}
      <p aria-live="polite" className="sr-only">
        {announce}
      </p>

      {!done && (
        <>
          {/* Drone */}
          <div ref={droneRef} className="absolute left-0 top-0 will-change-transform" aria-hidden="true">
            <DroneSvg />
          </div>

          {/* Crosshair */}
          <div ref={crosshairRef} className="pointer-events-none absolute left-0 top-0 will-change-transform" aria-hidden="true">
            <svg width="36" height="36" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#d6deeb" strokeWidth="1" opacity="0.7" />
              <line x1="18" y1="0" x2="18" y2="10" stroke="#d6deeb" strokeWidth="1" opacity="0.7" />
              <line x1="18" y1="26" x2="18" y2="36" stroke="#d6deeb" strokeWidth="1" opacity="0.7" />
              <line x1="0" y1="18" x2="10" y2="18" stroke="#d6deeb" strokeWidth="1" opacity="0.7" />
              <line x1="26" y1="18" x2="36" y2="18" stroke="#d6deeb" strokeWidth="1" opacity="0.7" />
            </svg>
          </div>

          {/* Detection boxes */}
          {boxes.map((box) => (
            <div
              key={box.id}
              aria-hidden="true"
              className="pointer-events-none absolute border-2 border-[#7da3ff]"
              style={{ left: box.x - 44, top: box.y - 44, width: 88, height: 88 }}
            >
              <span className="absolute -top-6 left-0 bg-[#7da3ff] px-1.5 py-0.5 text-[11px] text-[#0a0e15]">
                drone · {box.conf}
              </span>
            </div>
          ))}
        </>
      )}

      {/* End screen */}
      {done && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="max-w-md space-y-4 border border-[#7da3ff]/40 bg-[#0a0e15]/95 p-6 text-sm">
            <p className="text-[#7da3ff]">airspace clear — all drones catalogued</p>
            <p>
              detections: {score}/{TARGET_DETECTIONS}
              <br />
              misses: {misses}
              <br />
              accuracy: {score + misses > 0 ? Math.round((score / (score + misses)) * 100) : 0}%
            </p>
            <p className="opacity-60">(no drones were harmed. they were catalogued responsibly.)</p>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  reset();
                }}
                className="border border-[#7da3ff] px-3 py-1.5 text-[#7da3ff] transition-colors hover:bg-[#7da3ff]/10"
              >
                run again
              </button>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="border border-[#d6deeb]/40 px-3 py-1.5 transition-colors hover:bg-white/5"
              >
                exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
