import CitySkyline from "./svg/CitySkyline";
import SignalBeam from "./svg/SignalBeam";
import HeroFigure from "./svg/HeroFigure";
import BugMonster from "./svg/BugMonster";
import ErrorPanel from "./svg/ErrorPanel";
import Caption from "./Caption";

/**
 * Chapter 3 — "The Arrival"
 * The hero lands in the beam of light; a success wave sweeps the city,
 * flipping ERROR signage to green and fading the bug monsters out.
 */
export default function Chapter3() {
  return (
    <section
      data-chapter="3"
      className="relative h-screen min-h-[560px] overflow-hidden bg-gradient-to-b from-night via-night-soft to-night"
    >
      <div className="halftone absolute inset-0 z-20 pointer-events-none" />

      {/* the city, dimmed, waiting */}
      <CitySkyline className="absolute inset-0 h-full w-full opacity-60" />

      {/* signal beam behind the hero */}
      <SignalBeam className="absolute left-1/2 top-0 h-full -translate-x-1/2 z-[5]" />

      {/* success shockwave — scaled up by GSAP on landing */}
      <div
        data-wave
        className="absolute left-1/2 top-[62%] z-[6] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-neon opacity-0"
      />

      {/* remaining bug monsters — purged by the wave */}
      <BugMonster
        data-ch3-monster
        className="absolute left-[8%] top-[40%] w-16 md:w-24 z-10"
      />
      <BugMonster
        data-ch3-monster
        flip
        className="absolute right-[8%] top-[36%] w-20 md:w-28 z-10"
      />

      {/* signage that flips from ERROR to green as the wave passes */}
      <ErrorPanel
        data-ch3-sign
        errorLabel="ERROR"
        successLabel="FIXED"
        className="absolute left-[12%] top-[58%] w-32 md:w-44 z-10 -rotate-2"
      />
      <ErrorPanel
        data-ch3-sign
        errorLabel="500"
        successLabel="200 OK"
        className="absolute right-[14%] top-[56%] w-28 md:w-40 z-10 rotate-3"
      />
      <ErrorPanel
        data-ch3-sign
        errorLabel="FAILED"
        successLabel="SHIPPED"
        className="absolute left-[40%] top-[26%] w-28 md:w-40 z-10 rotate-1"
      />

      {/* the hero lands center frame */}
      <div
        data-hero
        className="absolute left-1/2 bottom-[4%] z-10 w-56 md:w-80 -translate-x-1/2"
      >
        <HeroFigure className="w-full" />
      </div>

      {/* narration */}
      <div className="absolute top-16 md:top-20 left-4 md:left-12 z-30 max-w-sm">
        <Caption>The signal was answered.</Caption>
      </div>
    </section>
  );
}
