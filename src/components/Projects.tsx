import Section from "./Section";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      kicker="Projects"
      title="Systems that shipped, ran, and were handed over."
      copy="From a pipe-failure prediction that came true in the field, to SCADA at an operating airport, to object detection on a Raspberry Pi."
    >
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className={`reveal card-surface card-hover flex flex-col ${
              project.featured ? "md:col-span-1 border-[var(--border-strong)]" : ""
            }`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-mono-ui text-xs text-[var(--text-muted)]">{project.period}</p>
              {project.featured && (
                <span className="font-mono-ui rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] text-[var(--accent)]">
                  featured
                </span>
              )}
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--accent)]">{project.context}</p>
            <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{project.summary}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--text-secondary)]">
              {project.highlights.map((h) => (
                <li key={h.slice(0, 40)}>{h}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {project.tags.map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
