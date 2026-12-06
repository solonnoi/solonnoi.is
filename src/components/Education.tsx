import Section from "./Section";
import { education } from "@/data/content";

/** Same ruled log as Experience, so the two read as one record. */
export default function Education() {
  return (
    <Section
      id="education"
      title="Computer science on an electrical engineering foundation."
      copy="Two parallel bachelor's degrees, a master's at DTU, and an exchange semester at TUM — the reason the software/hardware crossover runs through everything."
      tinted
    >
      <ol className="mt-14 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
        {education.map((item) => (
          <li
            key={item.title}
            className="grid gap-x-10 gap-y-3 py-9 md:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <p className="font-mono-ui tabular text-xs text-[var(--text-muted)] md:pt-1.5">
              {item.period}
            </p>
            <article className="max-w-[70ch]">
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.organization}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text-secondary)] marker:text-[var(--border-strong)]">
                {item.details.map((detail) => (
                  <li key={detail.slice(0, 40)}>{detail}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
