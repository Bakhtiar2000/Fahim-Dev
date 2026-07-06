const GLYPHS: {
  text: string;
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
}[] = [
  { text: "}", x: 120, y: 60, size: 40, color: "#2ee6d6", opacity: 0.6 },
  { text: "NaN", x: 320, y: 140, size: 28, color: "#ff2e63", opacity: 0.55 },
  { text: "undefined", x: 540, y: 170, size: 24, color: "#8b5cf6", opacity: 0.6 },
  { text: "};", x: 760, y: 180, size: 34, color: "#2ee6d6", opacity: 0.45 },
  { text: "NaN", x: 940, y: 90, size: 22, color: "#f5f5f0", opacity: 0.35 },
  { text: "null", x: 1120, y: 160, size: 26, color: "#ff2e63", opacity: 0.5 },
  { text: "undefined", x: 1280, y: 60, size: 20, color: "#2ee6d6", opacity: 0.5 },
  { text: "{", x: 220, y: 260, size: 34, color: "#8b5cf6", opacity: 0.4 },
  { text: "500", x: 680, y: 280, size: 24, color: "#ff3b30", opacity: 0.55 },
  { text: "TypeError", x: 1010, y: 250, size: 20, color: "#ff2e63", opacity: 0.45 },
];

type FallingGlyphsProps = {
  className?: string;
} & React.SVGProps<SVGSVGElement>;

/**
 * Broken-code debris drifting over the city. Each glyph is tagged
 * `[data-glyph]` for the Chapter 1 parallax fall.
 */
export default function FallingGlyphs({ className, ...rest }: FallingGlyphsProps) {
  return (
    <svg
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {GLYPHS.map((g, i) => (
        <text
          key={i}
          data-glyph
          x={g.x}
          y={g.y}
          fontSize={g.size}
          fill={g.color}
          opacity={g.opacity}
          style={{ fontFamily: "ui-monospace, 'Cascadia Code', Consolas, monospace" }}
        >
          {g.text}
        </text>
      ))}
    </svg>
  );
}
