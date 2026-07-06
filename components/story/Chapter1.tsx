import CitySkyline from "./svg/CitySkyline";
import StormStreaks from "./svg/StormStreaks";
import FallingGlyphs from "./svg/FallingGlyphs";
import BugMonster from "./svg/BugMonster";
import ErrorPanel from "./svg/ErrorPanel";
import WarningTriangle from "./svg/WarningTriangle";
import Caption from "./Caption";

/**
 * Chapter 1 — "The City in Chaos"
 * Dark skyline, bug monsters on the rooftops, red ERROR signage,
 * broken-code glyphs raining down.
 */
export default function Chapter1() {
  return (
    <section
      data-chapter="1"
      className="relative h-screen min-h-[560px] overflow-hidden bg-gradient-to-b from-night to-night-soft"
    >
      {/* halftone comic texture */}
      <div className="halftone absolute inset-0 z-20 pointer-events-none" />

      {/* skyline base */}
      <CitySkyline className="absolute inset-0 h-full w-full" />

      {/* storm rays sweeping the sky */}
      <StormStreaks className="absolute inset-0 h-full w-full mix-blend-screen" />

      {/* parallax layer of falling broken-code glyphs */}
      <FallingGlyphs className="absolute inset-0 h-full w-full z-10" />

      {/* bug monsters perched on the buildings */}
      <BugMonster
        data-ch1-monster
        className="absolute left-[6%] top-[42%] w-20 md:w-28 glow-magenta z-10"
      />
      <BugMonster
        data-ch1-monster
        flip
        className="absolute left-[38%] top-[28%] w-16 md:w-24 z-10"
      />
      <BugMonster
        data-ch1-monster
        className="absolute right-[10%] top-[38%] w-24 md:w-36 glow-magenta z-10"
      />
      <BugMonster
        data-ch1-monster
        flip
        className="absolute left-[58%] top-[58%] w-14 md:w-20 z-10"
      />

      {/* red ERROR signage + hazard signs */}
      <ErrorPanel
        data-ch1-sign
        className="absolute left-[16%] top-[56%] w-32 md:w-44 glow-red z-10"
      />
      <ErrorPanel
        data-ch1-sign
        errorLabel="404"
        className="absolute right-[22%] top-[62%] w-28 md:w-40 glow-red z-10 -rotate-3"
      />
      <WarningTriangle
        data-ch1-sign
        className="absolute left-[47%] top-[72%] w-12 md:w-16 z-10 rotate-6"
      />
      <WarningTriangle
        data-ch1-sign
        className="absolute right-[6%] top-[70%] w-10 md:w-14 z-10 -rotate-12"
      />

      {/* title card */}
      <div
        data-title-card
        className="absolute top-16 md:top-20 left-1/2 -translate-x-1/2 z-30 text-center w-full px-4"
      >
        <p className="font-comic tracking-[0.35em] text-neon text-sm md:text-base glow-cyan">
          A FAHIM.DEV PRODUCTION
        </p>
        <h1 className="font-comic text-5xl md:text-7xl text-paper mt-2 [text-shadow:4px_4px_0_#000,0_0_24px_rgba(46,230,214,0.5)]">
          THE LAST ENGINEER
        </h1>
      </div>

      {/* narration */}
      <div className="absolute bottom-10 left-4 md:left-12 z-30 max-w-md">
        <Caption>
          The city was overrun by broken builds and bad hires.
        </Caption>
      </div>
    </section>
  );
}
