import { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  copy?: string;
  tinted?: boolean;
  children: ReactNode;
};

/** Shared section shell: the heading carries the section, intro copy is optional. */
export default function Section({ id, title, copy, tinted, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={
        tinted
          ? "scroll-mt-20 border-y border-[var(--border-color)] bg-[var(--surface-soft)]"
          : "scroll-mt-20"
      }
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div data-reveal className="max-w-3xl space-y-4">
          <h2 id={`${id}-title`} className="section-title text-balance">
            {title}
          </h2>
          {copy && <p className="section-copy max-w-[65ch]">{copy}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
