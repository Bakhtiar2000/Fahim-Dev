import type {
  education as EducationData,
  languages as LanguagesData,
} from "@/lib/data";
import SectionHeading from "./SectionHeading";

/** Education, achievements and languages. */
export default function Education({
  education,
  achievements,
  languages,
}: {
  education: typeof EducationData;
  achievements: string[];
  languages: typeof LanguagesData;
}) {
  return (
    <section
      id="education"
      className="relative bg-night-soft px-4 py-20 md:px-12 md:py-28 scroll-mt-14"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="ORIGIN STORY"
          title="EDUCATION & ACHIEVEMENTS"
          accent="magenta"
        />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="comic-panel bg-panel p-6 shadow-[8px_8px_0_#000]">
            <h3 className="font-comic text-2xl tracking-wide text-neon">
              EDUCATION
            </h3>
            <p className="mt-3 font-semibold text-paper">{education.degree}</p>
            <p className="mt-1 text-sm text-paper/80">{education.institution}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-md border-2 border-black bg-night px-2 py-1 text-neon">
                {education.period}
              </span>
              <span className="rounded-md border-2 border-black bg-night px-2 py-1 text-victory">
                CGPA {education.cgpa}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="comic-panel bg-panel p-6 shadow-[8px_8px_0_#000]">
              <h3 className="font-comic text-2xl tracking-wide text-danger-bright">
                ACHIEVEMENTS
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-paper/85">
                {achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>

            <div className="comic-panel bg-panel p-6 shadow-[8px_8px_0_#000]">
              <h3 className="font-comic text-2xl tracking-wide text-bug">
                LANGUAGES
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="rounded-lg border-2 border-bug/60 bg-night px-3 py-1 text-sm text-paper/90"
                  >
                    <span className="font-semibold">{lang.name}</span>
                    <span className="text-paper/60"> — {lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
