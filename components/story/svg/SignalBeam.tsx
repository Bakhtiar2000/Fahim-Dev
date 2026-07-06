type SignalBeamProps = {
  className?: string;
} & React.SVGProps<SVGSVGElement>;

/**
 * The answered signal — a light column plus a jagged energy bolt.
 * The bolt uses `pathLength=100` with a matching dasharray so GSAP can
 * draw it by animating `strokeDashoffset` 100 → 0. Default state is fully
 * drawn (offset 0) so no-JS / reduced-motion users still see it.
 */
export default function SignalBeam({ className, ...rest }: SignalBeamProps) {
  return (
    <svg viewBox="0 0 200 620" className={className} aria-hidden="true" {...rest}>
      <defs>
        <linearGradient id="beam-column-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3efcec" stopOpacity="0.4" />
          <stop offset="1" stopColor="#3efcec" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <rect
        data-beam-column
        x="55"
        y="0"
        width="90"
        height="620"
        fill="url(#beam-column-grad)"
      />
      <path
        data-beam
        d="M100 0 L100 130 L82 168 L118 208 L88 252 L112 292 L100 330 L100 620"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset="0"
        stroke="#3efcec"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
