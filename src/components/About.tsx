import Section from "./Section";
import { useContent, useT } from "@/i18n";

export default function About() {
  const { about, education } = useContent();
  const t = useT();
  return (
    <Section id="about" title={t("Software and hardware, treated as one system.", "Software og hardware som ét system.")}>
      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="max-w-[68ch] space-y-5 text-base leading-8 text-[var(--text-secondary)]">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} data-reveal>{p}</p>
          ))}

          <div data-reveal className="pt-6">
            <h3 className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {t("Education", "Uddannelse")}
            </h3>
            <ol className="mt-4 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              {education.map((item) => (
                <li key={item.title} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                  <p className="font-mono-ui tabular text-xs leading-6 text-[var(--text-muted)]">{item.period}</p>
                  <div>
                    <p className="text-sm font-semibold leading-6 text-[var(--text-primary)]">{item.title}</p>
                    <p className="text-sm leading-6 text-[var(--text-secondary)]">{item.organization}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">{item.details[0]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <dl data-reveal className="card-surface h-fit space-y-4 lg:sticky lg:top-24">
          {about.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-0.5 border-b border-[var(--border-color)] pb-3 last:border-b-0 last:pb-0"
            >
              <dt className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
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
