import Section from "./Section";
import { skillGroups } from "@/data/content";

/** A spec sheet: group in the margin, tools on the line. */
export default function Skills() {
  return (
    <Section
      id="skills"
      title="Tools I actually use."
      copy="Grounded in the CV — no self-scored percentage bars."
    >
      <dl className="mt-14 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <dt className="text-sm font-semibold text-[var(--text-primary)] md:pt-1.5">
              {group.title}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="skill-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
