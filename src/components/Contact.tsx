import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import Section from "./Section";
import { site } from "@/data/content";
import { useT } from "@/i18n";

const linkClass =
  "pressable group flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] px-4 py-3 text-sm text-[var(--text-secondary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--text-primary)]";

/* The arrow leans toward where the link goes. */
const arrowClass =
  "transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5";

export default function Contact() {
  const t = useT();
  return (
    <Section
      id="contact"
      title={t("Let's build something that runs in the real world.", "Lad os bygge noget, der kører i den virkelige verden.")}
      copy={t("I'm working full-time at EFLA, but always up for a conversation about industrial software, predictive maintenance, embedded systems, SCADA, digital twins, or anything that spans software and hardware. Reach out.", "Jeg arbejder fuld tid hos EFLA, men er altid frisk på en snak om industriel software, forudsigende vedligeholdelse, embedded systemer, SCADA, digitale tvillinger eller alt, der spænder over software og hardware. Skriv endelig.")}
      tinted
    >
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
        <a href={`mailto:${site.email}`} data-reveal className={linkClass}>
          <span className="flex items-center gap-3">
            <Mail size={16} className="text-[var(--accent)]" aria-hidden="true" />
            {site.email}
          </span>
          <ArrowUpRight size={16} className={arrowClass} aria-hidden="true" />
        </a>
        <a href={`tel:${site.phoneDK.replace(/\s/g, "")}`} data-reveal className={linkClass}>
          <span className="flex items-center gap-3">
            <Phone size={16} className="text-[var(--accent)]" aria-hidden="true" />
            {site.phoneDK} (DK)
          </span>
          <ArrowUpRight size={16} className={arrowClass} aria-hidden="true" />
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" data-reveal className={linkClass}>
          <span className="flex items-center gap-3">
            <Linkedin size={16} className="text-[var(--accent)]" aria-hidden="true" />
            linkedin.com/in/solonnoi
          </span>
          <ArrowUpRight size={16} className={arrowClass} aria-hidden="true" />
        </a>
        <a href={site.github} target="_blank" rel="noreferrer" data-reveal className={linkClass}>
          <span className="flex items-center gap-3">
            <Github size={16} className="text-[var(--accent)]" aria-hidden="true" />
            github.com/solonnoi
          </span>
          <ArrowUpRight size={16} className={arrowClass} aria-hidden="true" />
        </a>
        <a
          href={site.cvPath}
          download
          className="pressable group flex min-h-12 items-center justify-between gap-3 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-foreground)] sm:col-span-2"
        >
          <span className="flex items-center gap-3">
            <Download size={16} aria-hidden="true" />
            {t("Download CV (PDF)", "Download CV (PDF, engelsk)")}
          </span>
          <ArrowUpRight size={16} className={arrowClass} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
