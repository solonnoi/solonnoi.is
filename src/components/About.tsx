import Section from "./Section";
import { about } from "@/data/content";

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      kicker="About"
      title="Software and hardware, treated as one system."
    >
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)]">
        <div className="reveal space-y-5 text-base leading-8 text-[var(--text-secondary)]">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>

        <dl className="reveal card-surface h-fit space-y-4">
          {about.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-0.5 border-b border-[var(--border-color)] pb-3 last:border-b-0 last:pb-0">
              <dt className="font-mono-ui text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                {fact.label}
              </dt>
              <dd className="text-sm text-[var(--text-secondary)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
