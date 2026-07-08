import Section from "./Section";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      kicker="Experience"
      title="Work tied to operating systems in the real world."
      copy="Commissioning, SCADA, startups, and teaching — all of it connected to infrastructure that has to keep running."
      tinted
    >
      <ol className="relative mt-12 space-y-8 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
        {experience.map((item) => (
          <li key={`${item.period}-${item.title}`} className="reveal relative">
            {/* Timeline node */}
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--page-bg)] sm:-left-[39px] ${
                item.current ? "bg-[var(--ok)]" : "bg-[var(--border-strong)]"
              }`}
            />
            <article className="card-surface card-hover">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="font-mono-ui text-xs text-[var(--text-muted)]">
                  {item.period}
                  {item.current && (
                    <span className="ml-2 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent)]">
                      active
                    </span>
                  )}
                </p>
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.organization}</p>
              <p className="mt-3 text-sm italic leading-6 text-[var(--text-muted)]">{item.blurb}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text-secondary)]">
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
