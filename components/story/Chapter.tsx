import CitySkyline from "./svg/CitySkyline";
import SignalBeam from "./svg/SignalBeam";
import HeroFigure from "./svg/HeroFigure";
import ErrorPanel from "./svg/ErrorPanel";
import EmployerFigure from "./svg/EmployerFigure";
import SpeechBubble from "./svg/SpeechBubble";
import Caption from "./Caption";

/**
 * The one and only chapter.
 *
 * Opening frame: wide city in distress (red signage) under the title card.
 *
 * As the user scrolls, Story.tsx scrubs the rescue over this markup: the
 * three grumpy employers step in one after another with their bubbles →
 * beam draws → hero drops → shockwave flips the signs green → the
 * employers' faces crossfade grumpy → wow → they slip away offscreen and
 * the closing caption lands.
 */
export default function Chapter() {
  return (
    <section
      data-chapter
      className="relative h-screen min-h-[600px] overflow-hidden bg-gradient-to-b from-night via-night-soft to-night"
    >
      {/* halftone comic texture */}
      <div className="halftone absolute inset-0 z-30 pointer-events-none" />

      {/* wide skyline backdrop */}
      <CitySkyline className="absolute inset-0 h-full w-full" />

      {/* signal beam behind the hero */}
      <SignalBeam className="absolute left-1/2 top-0 h-full -translate-x-1/2 z-[5]" />

      {/* landing shockwave — scaled up by GSAP */}
      <div
        data-wave
        className="absolute left-1/2 top-[58%] z-[6] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-neon opacity-0"
      />

      {/* signage that flips from red to green as the wave passes */}
      <ErrorPanel
        data-sign
        errorLabel="ERROR"
        successLabel="FIXED"
        className="absolute left-[17%] top-[48%] w-28 md:w-40 z-10 -rotate-2"
      />
      <ErrorPanel
        data-sign
        errorLabel="500"
        successLabel="200 OK"
        className="absolute right-[15%] top-[46%] w-24 md:w-36 z-10 rotate-3"
      />
      <ErrorPanel
        data-sign
        errorLabel="FAILED"
        successLabel="SHIPPED"
        className="absolute left-[36%] top-[20%] w-24 md:w-36 z-10 rotate-1"
      />

      {/* the hero lands center frame */}
      <div
        data-hero
        className="absolute left-1/2 bottom-[12%] z-10 w-44 md:w-72 -translate-x-1/2"
      >
        <HeroFigure className="w-full" />
      </div>

      {/* the three grumpy employers, street level */}
      <div
        data-person
        data-exit="left"
        className="absolute -bottom-2 left-[1%] md:left-[4%] z-20 w-24 md:w-48"
      >
        <SpeechBubble
          data-bubble
          lines={["NO WAY! WE MISSED", "THE DEADLINE AGAIN?!"]}
          tail="left"
          fontSize={22}
          className="absolute bottom-[92%] left-1 w-40 md:w-64 origin-bottom-left"
        />
        <EmployerFigure variant={1} mood="angry" data-employer className="w-full" />
      </div>
      <div
        data-person
        data-exit="left"
        className="absolute -bottom-2 left-[24%] md:left-[26%] z-20 w-24 md:w-48"
      >
        <SpeechBubble
          data-bubble
          lines={["ANOTHER AI MESS!", "RESCUE US O LORD!"]}
          tail="left"
          fontSize={24}
          className="absolute bottom-[92%] left-2 w-36 md:w-60 origin-bottom-left"
        />
        <EmployerFigure
          variant={2}
          mood="disappointed"
          data-employer
          className="w-full"
        />
      </div>
      <div
        data-person
        data-exit="right"
        className="absolute -bottom-2 right-[2%] md:right-[4%] z-20 w-24 md:w-48"
      >
        <SpeechBubble
          data-bubble
          lines={["WE NEED SOMEONE", "WHO SHIPS!"]}
          tail="right"
          fontSize={26}
          className="absolute bottom-[92%] right-1 w-36 md:w-60 origin-bottom-right"
        />
        <EmployerFigure
          variant={3}
          mood="shouting"
          data-employer
          className="w-full"
        />
      </div>

      {/* opening narration — fades upward as the employers step in */}
      <div
        data-intro
        className="absolute bottom-20 md:bottom-40 xl:bottom-60 left-1/2 -translate-x-1/2 z-30 w-full max-w-xl md:max-w-3xl px-6 text-center pointer-events-none"
      >
        <p className="comic-panel bg-bubble px-5 py-3 font-comic text-night text-lg md:text-2xl tracking-wide shadow-[6px_6px_0_#000]">
          The city was overrun by bad hires, missed deadlines, and failed
          projects. Employers desperately searched for someone to rescue them.
        </p>
      </div>

      {/* title card — exits upward as the scroll begins */}
      <div
        data-title-card
        className="absolute top-14 md:top-16 left-1/2 -translate-x-1/2 z-30 text-center w-full px-4 pointer-events-none"
      >
        <p className="font-comic tracking-[0.35em] text-neon text-sm md:text-base glow-cyan">
          A FAHIM.DEV PRODUCTION
        </p>
        <h1 className="font-comic text-4xl md:text-6xl text-paper mt-2 [text-shadow:4px_4px_0_#000,0_0_24px_rgba(46,230,214,0.5)]">
          THE LAST ENGINEER
        </h1>
      </div>

      {/* closing narration — pops once the employers have gone */}
      <div className="absolute bottom-10 left-4 md:left-12 z-30 max-w-sm">
        <Caption>Here comes your savior.</Caption>
      </div>
    </section>
  );
}
