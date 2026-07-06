"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Chapter1 from "./Chapter1";
import Chapter2 from "./Chapter2";
import Chapter3 from "./Chapter3";
import StickyCTA from "./StickyCTA";

gsap.registerPlugin(ScrollTrigger);

/**
 * Story orchestrator — owns every GSAP/ScrollTrigger instance for the
 * three-chapter intro.
 *
 * Three motion modes, resolved via gsap.matchMedia():
 *  1. reduceMotion  — static fallback: no pinning, no transforms, gentle
 *     opacity fades only. Chapter 3 renders pre-rescued (green signs).
 *  2. desktop (≥768px) — full pinned scrollytelling: each chapter pins and
 *     scrubs its own timeline.
 *  3. mobile (<768px) — no pinning (unreliable on mobile browsers); each
 *     story beat fades/slides in once as it enters the viewport.
 *
 * Everything is created inside gsap.context() and reverted on unmount so
 * hot reloads / route changes never leak triggers.
 *
 * To add a chapter later: append a <ChapterN> with data-chapter="N", then
 * add one timeline per mode below following the same pattern.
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
            // REDUCED MOTION — static comic. Captions and bubbles fade in
            // (opacity only), Chapter 3 shows the city already rescued.
            // ------------------------------------------------------------
            gsap.set('[data-chapter="3"] [data-face-error]', { opacity: 0 });
            gsap.set('[data-chapter="3"] [data-face-success]', { opacity: 1 });
            gsap.set("[data-ch3-monster]", { opacity: 0 });

            gsap
              .utils.toArray<Element>("[data-caption], [data-bubble]")
              .forEach((el) => {
                gsap.from(el, {
                  opacity: 0,
                  duration: 0.6,
                  ease: "power1.out",
                  scrollTrigger: { trigger: el, start: "top 85%" },
                });
              });
          } else {
            // Ambient antenna beacons blink in both animated modes.
            gsap.to("[data-blink]", {
              opacity: 0.15,
              duration: 0.7,
              repeat: -1,
              yoyo: true,
              ease: "power1.inOut",
              stagger: 0.35,
            });
          }

          if (!reduceMotion && isDesktop) {
            // ------------------------------------------------------------
            // DESKTOP — pinned, scrubbed scrollytelling.
            // ------------------------------------------------------------

            // ---- Chapter 1: "The City in Chaos" -------------------------
            // Pins for one extra viewport; glyphs rain (parallax), monsters
            // crawl up, signage flickers in, caption pops.
            const tl1 = gsap.timeline({
              scrollTrigger: {
                trigger: '[data-chapter="1"]',
                start: "top top",
                end: "+=100%",
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
              },
            });
            tl1
              // title card is visible from first paint; it exits upward as
              // the chaos takes over near the end of the pin
              .to("[data-title-card]", { y: -80, opacity: 0, duration: 0.4 }, 1.2)
              .to(
                "[data-glyph]",
                { y: 280, ease: "none", stagger: 0.05, duration: 1.6 },
                0,
              )
              .to(
                "[data-streak]",
                { xPercent: -20, opacity: 0.4, stagger: 0.06, duration: 1.5 },
                0,
              )
              .from(
                "[data-ch1-monster]",
                {
                  y: 70,
                  opacity: 0,
                  stagger: 0.15,
                  ease: "back.out(1.7)",
                  duration: 0.5,
                },
                0.15,
              )
              .from(
                "[data-ch1-sign]",
                {
                  scale: 0.5,
                  opacity: 0,
                  transformOrigin: "center",
                  stagger: 0.12,
                  duration: 0.4,
                },
                0.35,
              )
              .from(
                '[data-chapter="1"] [data-caption]',
                { scale: 0.5, opacity: 0, ease: "back.out(2)", duration: 0.5 },
                0.6,
              );

            // ---- Chapter 2: "The Desperate Search" ----------------------
            // Bubbles pop in sequentially with overshoot as the pin scrubs.
            const tl2 = gsap.timeline({
              scrollTrigger: {
                trigger: '[data-chapter="2"]',
                start: "top top",
                end: "+=120%",
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
              },
            });
            tl2
              .from(
                "[data-employer]",
                { y: 90, opacity: 0, stagger: 0.15, duration: 0.5 },
                0,
              )
              .from(
                "[data-bubble]",
                {
                  scale: 0,
                  opacity: 0,
                  ease: "back.out(2.2)",
                  stagger: 0.45,
                  duration: 0.5,
                },
                0.5,
              )
              .from(
                '[data-chapter="2"] [data-caption]',
                { scale: 0.5, opacity: 0, ease: "back.out(2)", duration: 0.5 },
                2.0,
              );

            // ---- Chapter 3: "The Arrival" -------------------------------
            // Beam draws (stroke-dashoffset), hero drops in, the success
            // wave expands and flips ERROR → green while monsters fade.
            const tl3 = gsap.timeline({
              scrollTrigger: {
                trigger: '[data-chapter="3"]',
                start: "top top",
                end: "+=160%",
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
              },
            });
            tl3
              .from("[data-beam-column]", { opacity: 0, duration: 0.3 }, 0)
              // pathLength=100 in the SVG → dashoffset 100 = fully hidden
              .fromTo(
                "[data-beam]",
                { strokeDashoffset: 100 },
                { strokeDashoffset: 0, ease: "none", duration: 0.5 },
                0.1,
              )
              .from(
                "[data-hero]",
                { y: -560, opacity: 0, ease: "power2.in", duration: 0.6 },
                0.4,
              )
              // landing shockwave
              .fromTo(
                "[data-wave]",
                { scale: 0, opacity: 0.9 },
                { scale: 30, opacity: 0, ease: "power1.out", duration: 1.0 },
                1.0,
              )
              // the wave flips the city to green, sign by sign
              .to(
                '[data-chapter="3"] [data-face-error]',
                { opacity: 0, stagger: 0.15, duration: 0.25 },
                1.05,
              )
              .to(
                '[data-chapter="3"] [data-face-success]',
                { opacity: 1, stagger: 0.15, duration: 0.25 },
                1.1,
              )
              .to(
                "[data-ch3-monster]",
                { opacity: 0, y: 50, stagger: 0.12, duration: 0.35 },
                1.05,
              )
              .from(
                '[data-chapter="3"] [data-caption]',
                { scale: 0.5, opacity: 0, ease: "back.out(2)", duration: 0.5 },
                1.7,
              );
          }

          if (!reduceMotion && !isDesktop) {
            // ------------------------------------------------------------
            // MOBILE — no pinning. Each beat plays once on viewport entry.
            // ------------------------------------------------------------

            // Chapter 1: chaos settles into frame
            gsap.from("[data-ch1-monster], [data-ch1-sign]", {
              y: 50,
              opacity: 0,
              stagger: 0.12,
              duration: 0.6,
              ease: "back.out(1.6)",
              scrollTrigger: {
                trigger: '[data-chapter="1"]',
                start: "top 70%",
              },
            });
            gsap.from('[data-chapter="1"] [data-caption]', {
              y: 30,
              opacity: 0,
              duration: 0.5,
              scrollTrigger: {
                trigger: '[data-chapter="1"]',
                start: "top 45%",
              },
            });
            // gentle ambient glyph drift instead of scroll parallax
            gsap.to("[data-glyph]", {
              y: 40,
              duration: 3,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              stagger: { each: 0.25, from: "random" },
            });

            // Chapter 2: bubbles pop in one after another
            gsap.from("[data-employer]", {
              y: 60,
              opacity: 0,
              stagger: 0.15,
              duration: 0.5,
              scrollTrigger: {
                trigger: '[data-chapter="2"]',
                start: "top 65%",
              },
            });
            gsap.from("[data-bubble]", {
              scale: 0,
              opacity: 0,
              ease: "back.out(2.2)",
              stagger: 0.35,
              duration: 0.5,
              scrollTrigger: {
                trigger: '[data-chapter="2"]',
                start: "top 50%",
              },
            });
            gsap.from('[data-chapter="2"] [data-caption]', {
              y: 30,
              opacity: 0,
              duration: 0.5,
              scrollTrigger: {
                trigger: '[data-chapter="2"]',
                start: "top 35%",
              },
            });

            // Chapter 3: the whole rescue plays as one entrance timeline
            const mtl3 = gsap.timeline({
              scrollTrigger: {
                trigger: '[data-chapter="3"]',
                start: "top 55%",
              },
            });
            mtl3
              .fromTo(
                "[data-beam]",
                { strokeDashoffset: 100 },
                { strokeDashoffset: 0, ease: "none", duration: 0.6 },
                0,
              )
              .from(
                "[data-hero]",
                { y: -400, opacity: 0, ease: "power2.in", duration: 0.6 },
                0.2,
              )
              .fromTo(
                "[data-wave]",
                { scale: 0, opacity: 0.9 },
                { scale: 30, opacity: 0, ease: "power1.out", duration: 0.9 },
                0.8,
              )
              .to(
                '[data-chapter="3"] [data-face-error]',
                { opacity: 0, stagger: 0.12, duration: 0.25 },
                0.85,
              )
              .to(
                '[data-chapter="3"] [data-face-success]',
                { opacity: 1, stagger: 0.12, duration: 0.25 },
                0.9,
              )
              .to(
                "[data-ch3-monster]",
                { opacity: 0, y: 40, stagger: 0.1, duration: 0.3 },
                0.85,
              )
              .from(
                '[data-chapter="3"] [data-caption]',
                { scale: 0.5, opacity: 0, ease: "back.out(2)", duration: 0.4 },
                1.3,
              );
          }

          // --------------------------------------------------------------
          // CTA emphasis — in every mode, the rescue button grows once the
          // reader reaches Chapter 3 (and shrinks back if they scroll up).
          // --------------------------------------------------------------
          ScrollTrigger.create({
            trigger: '[data-chapter="3"]',
            start: "top 60%",
            onEnter: () => setCtaEmphasized(true),
            onLeaveBack: () => setCtaEmphasized(false),
          });
        },
      );
    }, rootRef);

    // Revert every tween, trigger and matchMedia created above.
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <Chapter1 />
      <Chapter2 />
      <Chapter3 />
      <StickyCTA emphasized={ctaEmphasized} />
    </div>
  );
}
