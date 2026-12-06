import { ArrowRight } from "lucide-react";
import Section from "./Section";
import { tiers, PROMPTS_PER_ROUND, SECONDS_PER_PROMPT } from "@/data/signal";

/* A worked example (not one of the real questions) so the scoring is clear before you start. */
const EXAMPLE = {
  prompt: "Name a country I've lived in.",
  answers: [
    { name: "Germany", tier: 3 },
    { name: "Denmark", tier: 1 },
    { name: "Iceland", tier: 0 },
  ],
} as const;

export default function Play({ onStart }: { onStart: () => void }) {
  return (
    <Section
      id="play"
      title="How well do you know me? Obvious answers barely count."
      copy={`Signal or Noise: ${PROMPTS_PER_ROUND} questions about me, ${SECONDS_PER_PROMPT} seconds each. Every question has several right answers. The obvious ones are noise, and the rare ones are signal. New questions every day.`}
      tinted
    >
      <div className="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
        <div className="space-y-6">
          <button type="button" onClick={onStart} className="btn-primary group">
            Play today's round
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
            />
          </button>
          <dl className="flex flex-wrap gap-2">
            {tiers.map((t, i) => (
              <div key={t.label} className="signal-chip" data-tier={i}>
                <dt className="inline">{t.label}</dt>
                <dd className="tabular ml-1.5 inline opacity-80">{t.points}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-[var(--text-muted)]">
            Or type <span className="font-mono-ui">quiz</span> in the terminal: press <kbd className="font-mono-ui">`</kbd> anywhere.
          </p>
        </div>

        <figure className="card-surface" aria-label="Example question and its answer sheet">
          <p className="font-mono-ui text-xs text-[var(--text-muted)]">example</p>
          <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{EXAMPLE.prompt}</p>
          <ul className="mt-4 divide-y divide-[var(--border-color)]">
            {EXAMPLE.answers.map((a) => (
              <li key={a.name} className="flex items-center justify-between py-2.5 text-sm">
                <span className="text-[var(--text-secondary)]">{a.name}</span>
                <span className="signal-chip" data-tier={a.tier}>
                  {tiers[a.tier].label} · {tiers[a.tier].points}
                </span>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </Section>
  );
}
