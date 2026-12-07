import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HeatNetwork from "@/components/HeatNetwork";
import TwinSchematic from "@/components/TwinSchematic";
import { ProjectMedia } from "@/components/Projects";
import { useContent, useLang, useT } from "@/i18n";
import { useReveal } from "@/hooks/use-reveal";
import NotFound from "./NotFound";

const enter = (delay: number, travel = 10): CSSProperties =>
  ({ "--d": `${delay}ms`, "--y": `${travel}px` }) as CSSProperties;

export default function CaseStudy() {
  const { slug } = useParams();
  const { projects, site } = useContent();
  const { lang } = useLang();
  const t = useT();
  const studies = projects.filter((p) => p.slug && p.caseStudy);
  const index = studies.findIndex((p) => p.slug === slug);
  const project = studies[index];
  const next = studies.length > 1 ? studies[(index + 1) % studies.length] : undefined;

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} · ${site.shortName}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = site.domain;
    };
  }, [project]);

  useReveal([slug, lang]);

  if (!project?.caseStudy) return <NotFound />;
  const { caseStudy } = project;

  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      <Nav />

      <main id="main" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header key={slug} className="max-w-3xl pb-12 pt-14 md:pb-16 md:pt-20">
          <Link
            to="/#projects"
            style={enter(0, 0)}
            className="enter pressable group inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--accent)]"
          >
            <ArrowLeft
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5"
            />
            {t("All projects", "Alle projekter")}
          </Link>
          <p style={enter(40, 0)} className="enter font-mono-ui tabular mt-10 text-xs text-[var(--text-muted)]">
            {project.context} · {project.period}
          </p>
          <h1
            style={enter(80, 16)}
            className="enter mt-3 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl"
          >
            {project.title}
          </h1>
          <p style={enter(180, 8)} className="enter mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            {project.summary}
          </p>
        </header>

        {(project.visual || project.media) && (
          <div className="space-y-6">
            {project.visual && (
              <div style={enter(260, 0)} className="enter card-surface p-4 sm:p-6">
                {project.visual === "district-heating" ? <HeatNetwork /> : <TwinSchematic />}
              </div>
            )}
            {project.media && <ProjectMedia media={project.media} />}
          </div>
        )}

        <div className="grid gap-12 py-16 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-16 md:py-24">
          <article className="max-w-[68ch] space-y-14">
            {caseStudy.sections.map((section, i) => (
              <section key={section.heading} data-reveal>
                <p className="font-mono-ui tabular text-xs text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em]">{section.heading}</h2>
                {section.body && (
                  <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">{section.body}</p>
                )}
                {section.points && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-[var(--text-secondary)] marker:text-[var(--accent)]">
                    {section.points.map((pt) => (
                      <li key={pt.slice(0, 40)}>{pt}</li>
                    ))}
                  </ul>
                )}
                {section.figure && <ProjectMedia media={section.figure} className="mt-8" />}
                {section.link && (
                  <a
                    href={section.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]"
                  >
                    {section.link.label}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                    />
                  </a>
                )}
              </section>
            ))}
          </article>

          <aside data-reveal className="h-fit space-y-6 md:sticky md:top-24">
            <div>
              <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">{t("Role", "Rolle")}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{caseStudy.role}</p>
            </div>
            <div>
              <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">{t("Stack", "Teknologi")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {next && next.slug !== project.slug && (
          <Link
            to={`/work/${next.slug}`}
            data-reveal="rule"
            className="group mb-20 flex items-end justify-between gap-6 pt-8"
          >
            <span>
              <span className="font-mono-ui block text-xs text-[var(--text-muted)]">{t("Next case study", "Næste case")}</span>
              <span className="mt-2 block text-balance text-2xl font-semibold tracking-[-0.025em] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-3xl">
                {next.title}
              </span>
            </span>
            <ArrowRight
              size={22}
              aria-hidden="true"
              className="shrink-0 text-[var(--accent)] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
            />
          </Link>
        )}
      </main>

      <Footer />
    </div>
  );
}
