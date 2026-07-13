"use client";

type StickyCTAProps = {
  /** True once the reader reaches Chapter 3 — the button grows and pulses. */
  emphasized: boolean;
};

/**
 * Persistent rescue button. Fixed from the very first frame, always above
 * the pinned panels, and always a one-click escape hatch to the Case Files.
 */
export default function StickyCTA({ emphasized }: StickyCTAProps) {
  const handleClick = () => {
    const target = document.getElementById("contact");
    if (!target) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Skip to contact information — here I am to rescue you"
      className={`fixed bottom-5 right-5 z-50 comic-panel font-comic tracking-wider transition-all duration-500 cursor-pointer ${
        emphasized
          ? "cta-pulse scale-110 bg-neon text-night text-lg md:text-2xl px-5 py-3 md:px-7"
          : "bg-night-soft/85 text-neon text-sm md:text-base px-4 py-2 opacity-80 hover:opacity-100 hover:text-neon-bright"
      }`}
    >
      HERE I AM TO RESCUE YOU
    </button>
  );
}
