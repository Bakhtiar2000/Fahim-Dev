import type { Project } from "@/lib/data";
import SectionHeading from "./SectionHeading";

/**
 * Projects as mission reports: Problem → Solution → Result.
 * `id="case-files"` is the smooth-scroll target of the sticky rescue CTA.
 */
export default function CaseFiles({ projects }: { projects: Project[] }) {
  return (
    <section
      id="case-files"
      className="relative bg-night halftone px-4 py-20 md:px-12 md:py-28 scroll-mt-14"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="MISSION REPORTS" title="CASE FILES" />

        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="comic-panel flex flex-col bg-panel shadow-[8px_8px_0_#000] transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* file header */}
              <div className="flex items-center justify-between border-b-4 border-black bg-neon px-4 py-2">
                <span className="font-comic tracking-widest text-night">
                  {project.codename}
                </span>
                <span className="text-xs font-semibold text-night/80">
                  {project.period}
                </span>
              </div>

              <div className="flex grow flex-col gap-4 p-5">
                <div>
                  <h3 className="font-comic text-3xl text-paper tracking-wide">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-neon">
                    Role: {project.role}
                  </p>
                </div>

                <dl className="space-y-3 text-sm leading-relaxed text-paper/85">
                  <div>
                    <dt className="font-comic text-lg tracking-wide text-danger-bright">
                      PROBLEM
                    </dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-comic text-lg tracking-wide text-neon">
                      SOLUTION
                    </dt>
                    <dd>{project.solution}</dd>
                  </div>
                  <div>
                    <dt className="font-comic text-lg tracking-wide text-victory">
                      RESULT
                    </dt>
                    <dd>{project.result}</dd>
                  </div>
                </dl>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border-2 border-black bg-night px-2 py-0.5 text-xs font-medium text-bug"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3 pt-1">
                  {/* TODO: replace placeholder hrefs with real URLs */}
                  <a
                    target="_blank"
                    href={project.liveHref}
                    className="comic-panel border-[3px] bg-neon px-3 py-1 font-comic tracking-wider text-night hover:bg-neon-bright"
                  >
                    LIVE
                  </a>
                  <a
                    target="_blank"
                    href={project.repoHref}
                    className="comic-panel border-[3px] bg-night px-3 py-1 font-comic tracking-wider text-neon hover:text-neon-bright"
                  >
                    REPO
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
