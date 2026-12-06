import Section from "./Section";
import HeatNetwork from "./HeatNetwork";
import { projects, type Project } from "@/data/content";

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="tech-tag">
          {tag}
        </span>
      ))}
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--text-secondary)] marker:text-[var(--border-strong)]">
      {items.map((h) => (
        <li key={h.slice(0, 40)}>{h}</li>
      ))}
    </ul>
  );
}

/** Featured work: a wide panel, story on the left, evidence on the right. */
function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="card-surface grid gap-8 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:p-10">
      {project.visual === "district-heating" && (
        <div className="md:col-span-2">
          <HeatNetwork />
        </div>
      )}
      <div>
        <p className="font-mono-ui tabular text-xs text-[var(--text-muted)]">{project.period}</p>
        <h3 className="mt-3 text-balance text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-[var(--accent)]">{project.context}</p>
        <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">{project.summary}</p>
      </div>
      <div className="flex flex-col gap-6 md:border-l md:border-[var(--border-color)] md:pl-8">
        <Highlights items={project.highlights} />
        <div className="mt-auto">
          <Tags tags={project.tags} />
        </div>
      </div>
    </article>
  );
}

/** Everything else: an index of entries, ruled rather than boxed. */
function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="flex flex-col border-t border-[var(--border-strong)] pt-6">
      <p className="font-mono-ui tabular text-xs text-[var(--text-muted)]">{project.period}</p>
      <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
        {project.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-[var(--accent)]">{project.context}</p>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{project.summary}</p>
      <div className="mt-4">
        <Highlights items={project.highlights} />
      </div>
      <div className="mt-auto pt-5">
        <Tags tags={project.tags} />
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      title="Systems that shipped, ran, and were handed over."
      copy="From a pipe-failure prediction that came true in the field, to SCADA at an operating airport, to object detection on a Raspberry Pi."
    >
      <div className="mt-14 space-y-5">
        {featured.map((project) => (
          <FeaturedProject key={project.title} project={project} />
        ))}
      </div>

      <div className="mt-20 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {rest.map((project) => (
          <ProjectEntry key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
