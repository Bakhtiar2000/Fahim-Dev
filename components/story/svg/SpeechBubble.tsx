type SpeechBubbleProps = {
  lines: string[];
  className?: string;
  /** Which side the tail points toward */
  tail?: "left" | "right";
  fontSize?: number;
} & React.SVGProps<SVGSVGElement>;

/**
 * Classic comic speech bubble — cream fill, heavy black outline, Bangers
 * lettering. Pure SVG so GSAP can pop it in with transform-origin tricks.
 */
export default function SpeechBubble({
  lines,
  className,
  tail = "left",
  fontSize = 26,
  ...rest
}: SpeechBubbleProps) {
  const height = 34 + lines.length * (fontSize + 6) + 20; // bubble body height
  const tailPath =
    tail === "left"
      ? `M70 ${height - 6} L52 ${height + 26} L100 ${height - 6}`
      : `M190 ${height - 6} L208 ${height + 26} L160 ${height - 6}`;

  return (
    <svg
      viewBox={`0 0 260 ${height + 30}`}
      className={className}
      role="img"
      {...rest}
    >
      <title>{lines.join(" ")}</title>
      {/* tail first so the bubble body covers its top edge */}
      <path d={tailPath} fill="#f5f0e6" stroke="#000" strokeWidth="5" strokeLinejoin="round" />
      <rect
        x="4"
        y="4"
        width="252"
        height={height - 8}
        rx="18"
        fill="#f5f0e6"
        stroke="#000"
        strokeWidth="5"
      />
      <text
        x="130"
        textAnchor="middle"
        fill="#05070d"
        fontSize={fontSize}
        style={{ fontFamily: "var(--font-bangers), cursive" }}
      >
        {lines.map((line, i) => (
          <tspan key={i} x="130" y={34 + fontSize / 2 + i * (fontSize + 6)}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}
