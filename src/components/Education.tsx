import Section from "./Section";
import { education } from "@/data/content";

export default function Education() {
  return (
    <Section
      id="education"
      index="04"
      kicker="Education"
      title="Computer science on an electrical engineering foundation."
      copy="Two parallel bachelor's degrees, a master's at DTU, and an exchange semester at TUM — the reason the software/hardware crossover runs through everything."
      tinted
    >
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {education.map((item) => (
          <article key={item.title} className="reveal card-surface card-hover">
            <p className="font-mono-ui text-xs text-[var(--text-muted)]">{item.period}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.organization}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text-secondary)]">
              {item.details.map((detail) => (
                <li key={detail.slice(0, 40)}>{detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
