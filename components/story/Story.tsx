"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Chapter from "./Chapter";
import StickyCTA from "./StickyCTA";

gsap.registerPlugin(ScrollTrigger);

/**
 * Story orchestrator — owns every GSAP/ScrollTrigger instance for the
 * single-chapter intro.
 *
 * The beats, in order: the three grumpy employers step in one after
 * another with their bubbles → the signal beam draws and the hero drops →
 * the shockwave flips the signs green → the employers' faces crossfade
 * grumpy → wow → they slip offscreen and the closing caption lands.
 *
 * Three motion modes, resolved via gsap.matchMedia():
 *  1. reduceMotion  — static fallback: no pinning, no transforms; the scene
 *     renders pre-rescued (hero landed, green signs, wow faces, no bubbles)
 *     with a gentle opacity fade on the caption only.
 *  2. desktop (≥768px) — full pinned scrollytelling: the chapter pins and
 *     scrubs one timeline.
 *  3. mobile (<768px) — no pinning (unreliable on mobile browsers); the
 *     rescue plays once, time-based, as soon as the user starts scrolling.
 *
 * Everything is created inside gsap.context() and reverted on unmount so
 * hot reloads / route changes never leak triggers.
 */
export default function Story() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ctaEmphasized, setCtaEmphasized] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          // NOTE: gsap.matchMedia only runs the callback when at least one
          // condition matches — isMobile must be listed explicitly or
          // phones (not desktop, not reduced-motion) would get nothing.
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
            reduceMotion: boolean;
          };

          if (reduceMotion) {
            // ------------------------------------------------------------
            // REDUCED MOTION — static comic, already rescued. The default
            // DOM state has the hero landed and the beam drawn; we just
            // flip the city to green and the employers to awe.
            // ------------------------------------------------------------
            gsap.set("[data-face-error]", { opacity: 0 });
            gsap.set("[data-face-success]", { opacity: 1 });
            gsap.set("[data-bubble]", { opacity: 0 });
            gsap.set("[data-intro]", { opacity: 0 });
            gsap.set("[data-face-grumpy]", { opacity: 0 });
            gsap.set("[data-face-wow]", { opacity: 1 });

            gsap.from("[data-caption]", {
              opacity: 0,
              duration: 0.6,
              ease: "power1.out",
              scrollTrigger: { trigger: "[data-caption]", start: "top 85%" },
            });

            ScrollTrigger.create({
              trigger: "[data-chapter]",
              start: "25% top",
              onEnter: () => setCtaEmphasized(true),
              onLeaveBack: () => setCtaEmphasized(false),
            });
            return;
          }

          // Ambient antenna beacons blink in both animated modes.
          gsap.to("[data-blink]", {
            opacity: 0.15,
            duration: 0.7,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            stagger: 0.35,
          });

          // The whole story as one timeline — scrubbed on desktop, played
          // once on mobile. Durations are relative beats, not seconds.
          // Matched staggers on employers and bubbles mean each person
          // lands and immediately gets their line before the next steps in.
          const buildRescue = (tl: gsap.core.Timeline) =>
            tl
              // opening narration drifts up and dissolves while the first
              // two employers arrive; gone the moment the third steps in
              .to(
                "[data-intro]",
                { y: -70, opacity: 0, ease: "none", duration: 0.9 },
                0,
              )
              .from(
                "[data-employer]",
                {
                  y: 90,
                  opacity: 0,
                  stagger: 0.45,
                  duration: 0.5,
                  ease: "back.out(1.6)",
                },
                0,
              )
              .from(
                "[data-bubble]",
                {
                  scale: 0,
                  opacity: 0,
                  stagger: 0.45,
                  duration: 0.4,
                  ease: "back.out(2.2)",
                },
                0.3,
              )
              .to(
                "[data-title-card]",
                { y: -80, opacity: 0, duration: 0.4 },
                1.5,
              )
              .from("[data-beam-column]", { opacity: 0, duration: 0.3 }, 1.7)
              // pathLength=100 in the SVG → dashoffset 100 = fully hidden
              .fromTo(
                "[data-beam]",
                { strokeDashoffset: 100 },
                { strokeDashoffset: 0, ease: "none", duration: 0.5 },
                1.8,
              )
              .from(
                "[data-hero]",
                { y: -620, opacity: 0, ease: "power2.in", duration: 0.6 },
                2.1,
              )
              // landing shockwave
              .fromTo(
                "[data-wave]",
                { scale: 0, opacity: 0.9 },
                { scale: 30, opacity: 0, ease: "power1.out", duration: 1.0 },
                2.7,
              )
              // the shout dies in their throats
              .to(
                "[data-bubble]",
                {
                  scale: 0,
                  opacity: 0,
                  stagger: 0.08,
                  duration: 0.25,
                  ease: "back.in(1.8)",
                },
                2.7,
              )
              // the wave flips the city to green, sign by sign
              .to(
                "[data-face-error]",
                { opacity: 0, stagger: 0.12, duration: 0.25 },
                2.75,
              )
              .to(
                "[data-face-success]",
                { opacity: 1, stagger: 0.12, duration: 0.25 },
                2.8,
              )
              // grumpy → wow
              .to(
                "[data-face-grumpy]",
                { opacity: 0, stagger: 0.08, duration: 0.2 },
                2.8,
              )
              .to(
                "[data-face-wow]",
                { opacity: 1, stagger: 0.08, duration: 0.2 },
                2.85,
              )
              // a beat to soak in the awe, then they slip away
              .to(
                '[data-person][data-exit="left"]',
                {
                  xPercent: -160,
                  opacity: 0,
                  stagger: 0.12,
                  ease: "power2.in",
                  duration: 0.6,
                },
                3.6,
              )
              .to(
                '[data-person][data-exit="right"]',
                { xPercent: 160, opacity: 0, ease: "power2.in", duration: 0.6 },
                3.7,
              )
              .from(
                "[data-caption]",
                { scale: 0.5, opacity: 0, ease: "back.out(2)", duration: 0.5 },
                4.2,
              );

          if (isDesktop) {
            // ------------------------------------------------------------
            // DESKTOP — the chapter pins and the rescue scrubs with scroll.
            // ------------------------------------------------------------
            buildRescue(
              gsap.timeline({
                scrollTrigger: {
                  trigger: "[data-chapter]",
                  start: "top top",
                  end: "+=300%",
                  pin: true,
                  scrub: 0.6,
                  anticipatePin: 1,
                  onUpdate: (self) => setCtaEmphasized(self.progress > 0.55),
                },
              }),
            );
          } else {
            // ------------------------------------------------------------
            // MOBILE — no pinning. The whole rescue plays once, time-based,
            // as soon as the user scrolls past the opening frame.
            // ------------------------------------------------------------
            buildRescue(
              gsap.timeline({
                scrollTrigger: {
                  trigger: "[data-chapter]",
                  start: "8% top",
                },
              }),
            );
            ScrollTrigger.create({
              trigger: "[data-chapter]",
              start: "25% top",
              onEnter: () => setCtaEmphasized(true),
              onLeaveBack: () => setCtaEmphasized(false),
            });
          }
        },
      );
    }, rootRef);

    // Revert every tween, trigger and matchMedia created above.
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <Chapter />
      <StickyCTA emphasized={ctaEmphasized} />
    </div>
  );
}
