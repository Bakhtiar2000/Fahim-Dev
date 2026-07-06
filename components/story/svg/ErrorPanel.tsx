type ErrorPanelProps = {
  className?: string;
  /** Sign text in the broken state */
  errorLabel?: string;
  /** Sign text in the rescued state (Chapter 3 flip) */
  successLabel?: string;
} & React.SVGProps<SVGSVGElement>;

/**
 * Neon billboard motif. Renders both faces stacked:
 * - `[data-face-error]`   — red ERROR state (visible by default)
 * - `[data-face-success]` — green success state (opacity 0; GSAP fades it in
 *   during the Chapter 3 "success wave")
 */
export default function ErrorPanel({
  className,
  errorLabel = "ERROR",
  successLabel = "FIXED",
  ...rest
}: ErrorPanelProps) {
  return (
    <svg viewBox="0 0 160 92" className={className} aria-hidden="true" {...rest}>
      {/* billboard frame */}
      <rect
        x="6"
        y="6"
        width="148"
        height="80"
        rx="10"
        fill="#10070c"
        stroke="#000"
        strokeWidth="6"
      />
      {/* ERROR face */}
      <g data-face-error>
        <rect
          x="14"
          y="14"
          width="132"
          height="64"
          rx="6"
          fill="none"
          stroke="#ff3b30"
          strokeWidth="2.5"
          opacity="0.85"
        />
        <path
          d="M30 62 L40 44 L50 62 Z"
          fill="#ff3b30"
          stroke="#000"
          strokeWidth="2"
        />
        <rect x="38.6" y="49" width="2.8" height="7" rx="1.4" fill="#10070c" />
        <circle cx="40" cy="59" r="1.6" fill="#10070c" />
        <text
          x="98"
          y="58"
          textAnchor="middle"
          fill="#ff3b30"
          fontSize="26"
          letterSpacing="2"
          style={{ fontFamily: "var(--font-bangers), cursive" }}
        >
          {errorLabel}
        </text>
      </g>
      {/* SUCCESS face — hidden until the hero arrives */}
      <g data-face-success opacity="0">
        <rect
          x="14"
          y="14"
          width="132"
          height="64"
          rx="6"
          fill="#06140b"
          stroke="#2ee66b"
          strokeWidth="2.5"
        />
        <path
          d="M28 46 L38 58 L54 36"
          fill="none"
          stroke="#2ee66b"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="100"
          y="58"
          textAnchor="middle"
          fill="#2ee66b"
          fontSize="26"
          letterSpacing="2"
          style={{ fontFamily: "var(--font-bangers), cursive" }}
        >
          {successLabel}
        </text>
      </g>
    </svg>
  );
}
