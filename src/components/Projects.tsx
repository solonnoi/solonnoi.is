import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Section from "./Section";
import HeatNetwork from "./HeatNetwork";
import TwinSchematic from "./TwinSchematic";
import ProjectSketch from "./ProjectSketch";
import type { Media, Project } from "@/data/content";
import { useContent, useT } from "@/i18n";

export function ProjectMedia({ media, className = "" }: { media: Media; className?: string }) {
  return (
    <figure data-reveal="clip" className={className}>
      <div className="media-frame overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--surface-soft)]">
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          className="h-auto w-full object-cover"
        />
      </div>
      {media.caption && (
        <figcaption className="font-mono-ui mt-2.5 text-[11px] text-[var(--text-muted)]">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}

function CaseStudyLink({ slug }: { slug: string }) {
  const t = useT();
  return (
    <Link
      to={`/work/${slug}`}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]"
    >
      {t("Read the case study", "Læs casen")}
      <ArrowRight
        size={16}
        aria-hidden="true"
        className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
      />
    </Link>
  );
}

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
    <article data-reveal className="card-surface grid gap-8 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:p-10">
      {project.visual && (
        <div className="md:col-span-2">
          {project.visual === "district-heating" ? <HeatNetwork /> : <TwinSchematic />}
        </div>
      )}
      {!project.visual && project.media && (
        <ProjectMedia media={project.media} className="md:col-span-2" />
      )}
      <div>
        <p className="font-mono-ui tabular text-xs text-[var(--text-muted)]">{project.period}</p>
        <h3 className="mt-3 text-balance text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-[var(--accent)]">{project.context}</p>
        <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">{project.summary}</p>
        {project.slug && project.caseStudy && (
          <div className="mt-6">
            <CaseStudyLink slug={project.slug} />
          </div>
        )}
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
    <article data-reveal="rule" className="flex flex-col pt-6">
      {project.media ? (
        <ProjectMedia media={project.media} className="mb-6" />
      ) : (
        project.sketch && <ProjectSketch kind={project.sketch} className="mb-6" />
      )}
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
  const { projects } = useContent();
  const t = useT();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      title={t("Systems that shipped, ran, and were handed over.", "Systemer, der blev leveret, kørte og blev overdraget.")}
      copy={t("From a pipe-failure prediction that came true in the field, to SCADA at an operating airport, to object detection on a Raspberry Pi.", "Fra et forudsagt rørbrud, der skete i virkeligheden, til SCADA i en lufthavn i drift og objektgenkendelse på en Raspberry Pi.")}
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
