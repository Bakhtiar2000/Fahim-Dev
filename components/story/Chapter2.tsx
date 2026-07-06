import EmployerFigure from "./svg/EmployerFigure";
import SpeechBubble from "./svg/SpeechBubble";
import Caption from "./Caption";

/**
 * Chapter 2 — "The Desperate Search"
 * Exhausted employers shouting into their phones; speech bubbles pop in
 * one by one as the user scrolls.
 */
export default function Chapter2() {
  return (
    <section
      data-chapter="2"
      className="relative h-screen min-h-[560px] overflow-hidden bg-night-soft flex items-center justify-center"
    >
      <div className="halftone absolute inset-0 z-20 pointer-events-none" />

      {/* dim magenta emergency glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,46,99,0.12),transparent_65%)]" />

      {/* the office panel */}
      <div className="comic-panel relative z-10 mx-4 w-full max-w-4xl bg-panel px-4 pt-36 pb-0 md:px-10 md:pt-40 shadow-[10px_10px_0_#000] overflow-visible">
        {/* panel header strip */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between border-b-4 border-black bg-danger px-4 py-1.5">
          <span className="font-comic tracking-widest text-night text-sm md:text-base">
            HIRING WAR ROOM
          </span>
          <span className="font-comic tracking-widest text-night text-sm md:text-base">
            DAY 47
          </span>
        </div>

        <div className="grid grid-cols-3 items-end gap-2 md:gap-8">
          {/* each employer + their bubble */}
          <div className="relative">
            <SpeechBubble
              data-bubble
              lines={["WHERE IS", "THE HERO?!"]}
              tail="left"
              className="absolute -top-36 left-0 w-36 md:-top-40 md:w-56 origin-bottom-left"
            />
            <EmployerFigure variant={1} data-employer className="w-full" />
          </div>
          <div className="relative">
            <SpeechBubble
              data-bubble
              lines={["ANOTHER", "AI MESS!"]}
              tail="left"
              className="absolute -top-10 left-1 w-32 md:-top-36 md:left-2 md:w-52 origin-bottom-left"
            />
            <EmployerFigure variant={2} data-employer className="w-full" />
          </div>
          <div className="relative">
            <SpeechBubble
              data-bubble
              lines={["WE NEED SOMEONE", "WHO SHIPS!"]}
              tail="right"
              className="absolute -top-40 right-0 w-36 md:-top-44 md:w-60 origin-bottom-right"
            />
            <EmployerFigure variant={3} data-employer className="w-full" />
          </div>
        </div>
      </div>

      {/* narration */}
      <div className="absolute bottom-10 right-4 md:right-12 z-30 max-w-md">
        <Caption>They searched everywhere for one good engineer.</Caption>
      </div>
    </section>
  );
}
