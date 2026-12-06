import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import {
  PROMPTS_PER_ROUND,
  SECONDS_PER_PROMPT,
  prompts,
  ranks,
  tiers,
  type Answer,
  type Prompt,
} from "@/data/signal";

/**
 * Signal or Noise: seven questions about me, one answer each, 30 seconds per
 * question. Obvious right answers are noise; rare right answers are signal.
 * Everyone gets the same seven questions each day (Copenhagen time).
 * Nothing typed leaves the browser; only today's score is kept locally.
 */

type Result = {
  promptId: string;
  input: string;
  answer: Answer | null;
  timedOut: boolean;
};

type Stage = "question" | "reveal" | "done";

const LAUNCH = Date.UTC(2026, 11, 6);
const MAX_POINTS = PROMPTS_PER_ROUND * tiers[tiers.length - 1].points;
const SHARE_GLYPHS = ["⬜", "🟨", "🟧", "🟩", "⭐"];

// ---------------------------------------------------------------------------
// Helpers

function copenhagenDate(d = new Date()) {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Copenhagen" }).format(d);
}

function seeded(seedText: string) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickRound(seedText: string): Prompt[] {
  const rand = seeded(seedText);
  const pool = [...prompts];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, PROMPTS_PER_ROUND);
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/^(a|an|the)\s+/, "")
    .replace(/ð/g, "d")
    .replace(/þ/g, "th")
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9+#]/g, "");
}

function editDistanceAtMostOne(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function match(prompt: Prompt, input: string): Answer | null {
  const n = normalize(input);
  if (!n) return null;
  for (const answer of prompt.answers) {
    const forms = [answer.name, ...(answer.aliases ?? [])].map(normalize);
    if (forms.includes(n)) return answer;
  }
  // Forgive one typo on longer words.
  for (const answer of prompt.answers) {
    const forms = [answer.name, ...(answer.aliases ?? [])].map(normalize);
    if (forms.some((f) => f.length >= 5 && editDistanceAtMostOne(f, n))) return answer;
  }
  return null;
}

const pointsOf = (r: Result) => (r.answer ? tiers[r.answer.tier].points : 0);

function rankFor(total: number) {
  return ranks.find((r) => total >= r.min)?.title ?? ranks[ranks.length - 1].title;
}

function storageGet(key: string): Result[] | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Result[]) : null;
  } catch {
    return null;
  }
}

function storageSet(key: string, value: Result[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode or storage disabled: the round just isn't remembered */
  }
}

// ---------------------------------------------------------------------------

type SignalGameProps = {
  open: boolean;
  onClose: () => void;
};

export default function SignalGame({ open, onClose }: SignalGameProps) {
  const today = copenhagenDate();
  const roundNo = Math.floor((Date.parse(today) - LAUNCH) / 86_400_000) + 1;
  const storageKey = `signal-or-noise:${today}`;

  const [practiceSeed, setPracticeSeed] = useState<string | null>(null);
  const round = useMemo(() => pickRound(practiceSeed ?? today), [practiceSeed, today]);

  const [stage, setStage] = useState<Stage>("question");
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [input, setInput] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(SECONDS_PER_PROMPT);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const prompt = round[index];
  const last = results[results.length - 1];
  const total = results.reduce((sum, r) => sum + pointsOf(r), 0);

  // Opening: resume today's finished round, or start fresh.
  useEffect(() => {
    if (!open) return;
    setPracticeSeed(null);
    setCopied(false);
    const saved = storageGet(storageKey);
    if (saved && saved.length === PROMPTS_PER_ROUND) {
      setResults(saved);
      setStage("done");
    } else {
      setResults([]);
      setIndex(0);
      setInput("");
      setStage("question");
    }
  }, [open, storageKey]);

  const lockIn = useCallback(
    (timedOut: boolean) => {
      if (stage !== "question") return;
      const value = timedOut ? input : input.trim();
      if (!timedOut && !value) return;
      setResults((prev) => [
        ...prev,
        { promptId: prompt.id, input: value, answer: match(prompt, value), timedOut: timedOut && !match(prompt, value) },
      ]);
      setStage("reveal");
    },
    [input, prompt, stage],
  );

  // Countdown for the current question.
  useEffect(() => {
    if (!open || stage !== "question") return;
    setSecondsLeft(SECONDS_PER_PROMPT);
    const started = Date.now();
    const id = window.setInterval(() => {
      const left = SECONDS_PER_PROMPT - Math.floor((Date.now() - started) / 1000);
      setSecondsLeft(Math.max(0, left));
    }, 250);
    return () => window.clearInterval(id);
  }, [open, stage, index]);

  useEffect(() => {
    if (stage === "question" && secondsLeft === 0) lockIn(true);
  }, [secondsLeft, stage, lockIn]);

  // Focus follows the stage so the whole round works from the keyboard.
  useEffect(() => {
    if (!open) return;
    if (stage === "question") inputRef.current?.focus();
    if (stage === "reveal") nextRef.current?.focus();
  }, [open, stage, index]);

  // Esc closes; keep Tab inside the dialog.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          "button, input, [href], [tabindex]:not([tabindex='-1'])",
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Stop the page behind from scrolling.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const next = () => {
    if (index + 1 >= round.length) {
      if (!practiceSeed) storageSet(storageKey, results);
      setStage("done");
      return;
    }
    setIndex((i) => i + 1);
    setInput("");
    setStage("question");
  };

  const startPractice = () => {
    setPracticeSeed(`practice-${Date.now()}`);
    setResults([]);
    setIndex(0);
    setInput("");
    setCopied(false);
    setStage("question");
  };

  const share = async () => {
    const line = results.map((r) => (r.answer ? SHARE_GLYPHS[r.answer.tier] : "⬛")).join("");
    const text = `Signal or Noise${practiceSeed ? " (practice)" : ` #${roundNo}`} · solonnoi.is\n${line}  ${total}/${MAX_POINTS}\n${rankFor(total)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your result:", text);
    }
  };

  if (!open) return null;

  const doneRound = stage === "done" ? (practiceSeed ? round : pickRound(today)) : round;

  return (
    <div
      className="signal-backdrop fixed inset-0 z-50 overflow-y-auto bg-[var(--page-bg)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signal-title"
    >
      <div ref={dialogRef} className="signal-panel mx-auto flex min-h-full max-w-2xl flex-col px-5 pb-10 pt-5 sm:px-8">
        {/* Header */}
        <header className="flex items-center justify-between gap-4">
          <div>
            <h2 id="signal-title" className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Signal or Noise
            </h2>
            <p className="font-mono-ui tabular text-xs text-[var(--text-muted)]">
              {practiceSeed ? "practice round" : `daily #${roundNo} · ${today}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            aria-label="Close the game"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        {/* Progress: one mark per question, coloured by how rare the answer was */}
        <ol className="mt-6 grid grid-cols-7 gap-1.5" aria-label="Progress">
          {Array.from({ length: PROMPTS_PER_ROUND }, (_, i) => {
            const r = results[i];
            const state = r ? (r.answer ? `t${r.answer.tier}` : "miss") : i === index && stage !== "done" ? "now" : "todo";
            return <li key={i} className="signal-pip" data-state={state} aria-label={`Question ${i + 1}`} />;
          })}
        </ol>

        {stage === "question" && (
          <section key={`q-${index}`} className="signal-step mt-12 flex-1">
            <p className="font-mono-ui tabular text-xs text-[var(--text-muted)]">
              question {index + 1} of {PROMPTS_PER_ROUND}
            </p>
            <p className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              {prompt.text}
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="relative block h-1 flex-1 overflow-hidden rounded-full bg-[var(--border-color)]">
                <span
                  key={`t-${index}`}
                  className="signal-timer absolute inset-0 rounded-full"
                  data-low={secondsLeft <= 5}
                  style={{ animationDuration: `${SECONDS_PER_PROMPT}s` }}
                />
              </span>
              <span className="font-mono-ui tabular w-8 text-right text-sm text-[var(--text-muted)]" aria-hidden="true">
                {secondsLeft}
              </span>
            </div>

            <form
              className="mt-6 flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                lockIn(false);
              }}
            >
              <label htmlFor="signal-input" className="sr-only">
                Your answer
              </label>
              <input
                id="signal-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={60}
                placeholder="Your answer"
                className="h-12 w-full min-w-0 rounded-xl sm:flex-1 border border-[var(--border-strong)] bg-[var(--surface-strong)] px-4 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              <button type="submit" className="btn-primary h-12 justify-center" disabled={!input.trim()}>
                Lock in
              </button>
            </form>
            <p className="mt-4 text-sm text-[var(--text-muted)]">
              One answer. Any right answer scores, and the rarer it is, the more it's worth.
            </p>
          </section>
        )}

        {stage === "reveal" && last && (
          <section key={`r-${index}`} className="signal-step mt-12 flex-1" aria-live="polite">
            <p className="font-mono-ui tabular text-xs text-[var(--text-muted)]">
              question {index + 1} of {PROMPTS_PER_ROUND}
            </p>
            <p className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{prompt.text}</p>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              {last.answer ? (
                <>
                  <span className="signal-chip" data-tier={last.answer.tier}>
                    {tiers[last.answer.tier].label}
                  </span>
                  <span className="text-2xl font-semibold text-[var(--text-primary)]">
                    +{tiers[last.answer.tier].points}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)]">for “{last.answer.name}”</span>
                </>
              ) : (
                <>
                  <span className="signal-chip" data-tier="miss">
                    {last.timedOut && !last.input ? "Time's up" : "Not on my list"}
                  </span>
                  {last.input && <span className="text-sm text-[var(--text-secondary)]">“{last.input}”</span>}
                </>
              )}
            </div>

            <h3 className="mt-8 text-sm font-semibold text-[var(--text-primary)]">The answer sheet</h3>
            <ul className="mt-3 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              {[...prompt.answers]
                .sort((a, b) => b.tier - a.tier)
                .map((a) => (
                  <li
                    key={a.name}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    data-picked={last.answer?.name === a.name}
                  >
                    <span
                      className={
                        last.answer?.name === a.name
                          ? "font-semibold text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)]"
                      }
                    >
                      {a.name}
                    </span>
                    <span className="font-mono-ui tabular text-xs text-[var(--text-muted)]">
                      {tiers[a.tier].label.toLowerCase()} · {tiers[a.tier].points}
                    </span>
                  </li>
                ))}
            </ul>

            <button ref={nextRef} type="button" onClick={next} className="btn-primary mt-8 w-full justify-center sm:w-auto">
              {index + 1 >= round.length ? "See my score" : "Next question"}
            </button>
          </section>
        )}

        {stage === "done" && (
          <section className="signal-step mt-12 flex-1">
            <p className="font-mono-ui text-xs text-[var(--text-muted)]">
              {practiceSeed ? "practice round" : "today's round"}
            </p>
            <p className="mt-2 text-5xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
              <span className="tabular">{total}</span>
              <span className="text-2xl text-[var(--text-muted)]"> / {MAX_POINTS}</span>
            </p>
            <p className="mt-2 text-xl font-semibold text-[var(--accent)]">{rankFor(total)}</p>

            <ul className="mt-8 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              {results.map((r, i) => {
                const p = doneRound.find((q) => q.id === r.promptId) ?? prompts.find((q) => q.id === r.promptId);
                return (
                  <li key={r.promptId + i} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm">
                    <span className="min-w-0">
                      <span className="block truncate text-[var(--text-secondary)]">{p?.text}</span>
                      <span className="block truncate font-medium text-[var(--text-primary)]">
                        {r.answer ? r.answer.name : r.input ? `“${r.input}”` : "no answer"}
                      </span>
                    </span>
                    <span className="signal-chip" data-tier={r.answer ? r.answer.tier : "miss"}>
                      {r.answer ? `+${tiers[r.answer.tier].points}` : "0"}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={share} className="btn-primary justify-center">
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? "Copied" : "Copy my result"}
              </button>
              <button type="button" onClick={startPractice} className="btn-secondary justify-center">
                Play a practice round
              </button>
            </div>
            <p className="mt-6 text-sm leading-6 text-[var(--text-muted)]">
              {practiceSeed ? "Practice rounds use a random set of questions." : "New questions every day at midnight, Copenhagen time."} How rare an
              answer is comes from my own guess at what people will say. Nothing you type leaves your browser.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
