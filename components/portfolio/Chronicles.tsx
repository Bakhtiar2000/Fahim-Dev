import type { experience as ExperienceData } from "@/lib/data";
import SectionHeading from "./SectionHeading";

/** Experience timeline. */
export default function Chronicles({
  experience,
}: {
  experience: typeof ExperienceData;
}) {
  return (
    <section
      id="chronicles"
      className="relative bg-night-soft px-4 py-20 md:px-12 md:py-28 scroll-mt-14"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="THE TIMELINE" title="CHRONICLES" accent="magenta" />

        <ol className="relative ml-3 border-l-4 border-black pl-8 md:ml-6">
          {experience.map((job) => (
            <li key={job.company} className="relative pb-10">
              {/* timeline node */}
              <span className="absolute -left-[46px] top-1 h-6 w-6 rounded-full border-4 border-black bg-danger-bright glow-magenta" />
              <div className="comic-panel bg-panel p-6 shadow-[8px_8px_0_#000]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-comic text-2xl md:text-3xl tracking-wide text-paper">
                    {job.role}
                  </h3>
                  <span className="rounded-md border-2 border-black bg-night px-2 py-0.5 text-xs font-semibold text-neon">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-danger-bright">
                  {job.company}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-paper/85">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
