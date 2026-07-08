import Section from "./Section";
import { skillGroups } from "@/data/content";

export default function Skills() {
  return (
    <Section
      id="skills"
      index="05"
      kicker="Skills"
      title="Tools I actually use."
      copy="Grounded in the CV — no self-scored percentage bars."
    >
      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <article key={group.title} className="reveal card-surface card-hover">
            <h3 className="font-mono-ui text-sm font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="skill-pill">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
