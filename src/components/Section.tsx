import { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

type SectionProps = {
  id: string;
  index: string; // e.g. "01"
  kicker: string;
  title: string;
  copy?: string;
  tinted?: boolean;
  children: ReactNode;
};

/** Shared section shell: numbered mono kicker, title, optional intro copy. */
export default function Section({ id, index, kicker, title, copy, tinted, children }: SectionProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id={id}
      ref={ref}
      className={
        tinted
          ? "border-y border-[var(--border-color)] bg-[var(--surface-soft)]/70 scroll-mt-20"
          : "scroll-mt-20"
      }
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="reveal max-w-3xl space-y-4">
          <p className="section-kicker">
            <span aria-hidden="true">{index} / </span>
            {kicker}
          </p>
          <h2 className="section-title text-balance">{title}</h2>
          {copy && <p className="section-copy">{copy}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
