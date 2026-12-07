import Section from "./Section";
import { useContent, useT } from "@/i18n";

/** A log, not a stack of cards: dates in the margin, work on the line. */
export default function Experience() {
  const { experience } = useContent();
  const t = useT();
  return (
    <Section
      id="experience"
      title={t("Work tied to operating systems in the real world.", "Arbejde bundet til systemer i drift.")}
      copy={t("Commissioning, SCADA, startups, and teaching — all of it connected to infrastructure that has to keep running.", "Idriftsættelse, SCADA, startups og undervisning: alt sammen knyttet til infrastruktur, der skal blive ved med at køre.")}
      tinted
    >
      <ol className="mt-14 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
        {experience.map((item) => (
          <li
            key={`${item.period}-${item.title}`}
            data-reveal
            className="grid gap-x-10 gap-y-3 py-9 md:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <div className="font-mono-ui tabular flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] md:flex-col md:items-start md:pt-1.5">
              <span>{item.period}</span>
              {item.current && (
                <span className="inline-flex items-center gap-1.5 text-[var(--ok)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                  {t("active", "aktiv")}
                </span>
              )}
            </div>

            <article className="max-w-[70ch]">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.organization}</p>
              <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{item.blurb}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text-secondary)] marker:text-[var(--border-strong)]">
                {item.details.map((detail) => (
                  <li key={detail.slice(0, 40)}>{detail}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
