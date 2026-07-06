import SectionHeading from "./SectionHeading";

const CATEGORY_ACCENTS = [
  "text-neon border-neon/60",
  "text-danger-bright border-danger-bright/60",
  "text-bug border-bug/60",
  "text-victory border-victory/60",
];

/** Skill chips grouped by category, neon-badged. */
export default function Skills({
  skills,
}: {
  skills: { category: string; items: string[] }[];
}) {
  return (
    <section
      id="skills"
      className="relative bg-night halftone px-4 py-20 md:px-12 md:py-28 scroll-mt-14"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="THE ARSENAL" title="SKILLS" />

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group, i) => (
            <div
              key={group.category}
              className="comic-panel bg-panel p-6 shadow-[8px_8px_0_#000]"
            >
              <h3
                className={`font-comic text-2xl tracking-wide ${CATEGORY_ACCENTS[i % CATEGORY_ACCENTS.length].split(" ")[0]}`}
              >
                {group.category.toUpperCase()}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={`rounded-lg border-2 bg-night px-3 py-1 text-sm font-medium text-paper/90 ${CATEGORY_ACCENTS[i % CATEGORY_ACCENTS.length].split(" ")[1]}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
